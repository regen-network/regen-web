import { renderToStaticMarkup } from 'react-dom/server';
import parse, { DOMNode, domToReact } from 'html-react-parser';
import { Module } from 'module';
import { dirname, join } from 'path';

import {
  getSafeLinkHref,
  isSafeHref,
  parseSafeHtml,
  parseSafeText,
  safeDocumentHtmlOptions,
  safeHtmlOptions,
} from './safeHtml';

// html-react-parser uses htmlparser2 on the server and the browser's own
// parser in the browser (html-dom-parser's server and client builds). Run
// every check on both. Those builds aren't in html-dom-parser's exports, so
// load them from the copy html-react-parser uses.
const require = Module.createRequire(import.meta.url);
const htmlDomParserDir = dirname(
  Module.createRequire(require.resolve('html-react-parser')).resolve(
    'html-dom-parser',
  ),
);
type HtmlToDOM = (html: string, options?: object) => DOMNode[];
const serverHtmlToDOM: HtmlToDOM = require(join(
  htmlDomParserDir,
  'lib/server/html-to-dom.js',
));
const clientHtmlToDOM: HtmlToDOM = require(join(
  htmlDomParserDir,
  'lib/client/html-to-dom.js',
));
const domParserOptions = { lowerCaseAttributeNames: false };
const parsers = {
  htmlparser2: (html: string, options = safeHtmlOptions) =>
    domToReact(serverHtmlToDOM(html, domParserOptions), options),
  'browser DOMParser': (html: string, options = safeHtmlOptions) =>
    domToReact(clientHtmlToDOM(html), options),
};

const toHtml = (node: ReturnType<typeof parseSafeHtml>) =>
  renderToStaticMarkup(<>{node}</>);

const ALLEGHENY_LINK =
  '<a href="https://alleghenylandtrust.org/" target="_blank" rel="noopener noreferrer">Allegheny Land Trust</a>';

const PAYLOADS = [
  `<iframe srcdoc="<script>fetch('/marketplace/v1/graphql',{credentials:'include'})</script>"></iframe>`,
  '<a href="javascript:alert(document.cookie)">click</a>',
  '<a href="  JaVaScRiPt:alert(1)">click</a>',
  '<a HREF="javascript:alert(1)">click</a>',
  '<a href="&#106;avascript:alert(1)">click</a>',
  '<a href="java&#x09;script:alert(1)">click</a>',
  '<a href="data:text/html,<script>alert(1)</script>">click</a>',
  '<a href="vbscript:msgbox(1)">click</a>',
  '<script>alert(1)</script>',
  '<script src="https://evil.example/x.js"></script>',
  '<img src="x" onerror="alert(1)">',
  '<svg onload="alert(1)"><a xlink:href="javascript:alert(1)"><text>x</text></a></svg>',
  '<style>body { display: none }</style>',
  '<object data="javascript:alert(1)"></object>',
  '<embed src="javascript:alert(1)">',
  '<form action="javascript:alert(1)"><input name="x"><button formaction="javascript:alert(1)">go</button></form>',
  '<meta http-equiv="refresh" content="0;url=javascript:alert(1)">',
  '<base href="javascript:alert(1)//">',
  '<link rel="stylesheet" href="https://evil.example/x.css">',
  '<p style="background:url(javascript:alert(1))" onclick="alert(1)">x</p>',
  '<math><mtext><table><mglyph><style><img src=x onerror=alert(1)>',
  '<noscript><p title="</noscript><img src=x onerror=alert(1)>"></noscript>',
  '<!--><script>alert(1)</script>-->',
  '<textarea><script>alert(1)</script></textarea>',
  '<a href="https://ok.example" onclick="alert(1)" style="x" rel="opener">ok</a>',
];

const FORBIDDEN =
  /<(script|style|iframe|img|svg|object|embed|form|input|button|meta|base|link|math|textarea|noscript)\b|javascript:|vbscript:|data:|srcdoc|\son\w+=|style=/i;

describe('isSafeHref', () => {
  it.each([
    'https://alleghenylandtrust.org/',
    'http://example.org',
    'HTTPS://EXAMPLE.ORG',
    ' https://example.org ',
    'mailto:info@regen.network',
    'MAILTO:info@regen.network',
  ])('accepts %s', href => expect(isSafeHref(href)).toBe(true));

  it.each([
    undefined,
    '',
    'javascript:alert(1)',
    ' JavaScript:alert(1)',
    'java\tscript:alert(1)',
    '\u0001javascript:alert(1)',
    'data:text/html,x',
    'vbscript:x',
    '/relative/path',
    '//evil.example',
    'https:evil.example',
    'ftp://example.org',
  ])('refuses %s', href => expect(isSafeHref(href)).toBe(false));
});

describe.each(Object.entries(parsers))('safe HTML with %s', (_, parseWith) => {
  it.each(
    PAYLOADS.flatMap(payload => [
      { payload, options: safeHtmlOptions, tags: 'text tags' },
      { payload, options: safeDocumentHtmlOptions, tags: 'document tags' },
    ]),
  )(
    'renders nothing executable for $payload ($tags)',
    ({ payload, options }) => {
      const html = toHtml(parseWith(payload, options));
      expect(html).not.toMatch(FORBIDDEN);
      // Every link left has only a safe href, rel and target.
      for (const [, attributes] of html.matchAll(/<a\b([^>]*)>/g)) {
        expect(attributes).toMatch(/rel="noopener noreferrer"/);
        expect(attributes.replace(/ (href|rel|target)="[^"]*"/g, '')).toBe('');
        const href = attributes.match(/href="([^"]*)"/)?.[1];
        if (href) expect(isSafeHref(href)).toBe(true);
      }
    },
  );

  it('keeps the C02-003 story link', () => {
    expect(toHtml(parseWith(`Managed by ${ALLEGHENY_LINK}.`))).toBe(
      `Managed by ${ALLEGHENY_LINK}.`,
    );
  });

  it('keeps mailto links, sets rel and drops targets other than _blank', () => {
    expect(
      toHtml(
        parseWith(
          '<a href="mailto:info@example.org">mail</a> <a href="https://example.org" target="_top" rel="opener">site</a>',
        ),
      ),
    ).toBe(
      '<a href="mailto:info@example.org" rel="noopener noreferrer">mail</a> <a href="https://example.org" rel="noopener noreferrer">site</a>',
    );
  });

  it('renders a link with an unsafe href without its href', () => {
    expect(toHtml(parseWith('<a href="javascript:alert(1)">click</a>'))).toBe(
      '<a rel="noopener noreferrer">click</a>',
    );
  });

  it('keeps the allowed elements without their attributes', () => {
    expect(
      toHtml(
        parseWith(
          '<p class="x" id="y">Some <strong>bold</strong>, <em>em</em>, <b>b</b> and <i title="t">i</i><br>text, CO<sub class="x">2</sub> and m<sup>2</sup></p>',
        ),
      ),
    ).toBe(
      '<p>Some <strong>bold</strong>, <em>em</em>, <b>b</b> and <i>i</i><br/>text, CO<sub>2</sub> and m<sup>2</sup></p>',
    );
  });

  it('drops other elements but keeps their text', () => {
    expect(
      toHtml(
        parseWith(
          '<div>Hello <span style="color:red">world</span><button onclick="x()">!</button></div><h1>Title</h1>',
        ),
      ),
    ).toBe('Hello world!Title');
  });

  it('drops script and style content', () => {
    expect(
      toHtml(parseWith('a<script>alert(1)</script>b<style>p{}</style>c')),
    ).toBe('abc');
  });

  it.each([
    'A story about <a href="https://alleghenylandtrust.',
    'A story about <a href="javascript:alert(1)',
    'A story about <a href="https://example.org" target="_bl',
    'A story about <scr',
    'A story about <script>alert(1)',
    'A story about <iframe srcdoc="<script>alert(1)</script>',
  ])('does not render a cut-off tag as markup: %s', truncated => {
    const html = toHtml(parseWith(truncated));
    expect(html).not.toMatch(FORBIDDEN);
    expect(html).not.toMatch(/<a\b/);
    expect(html.startsWith('A story about ')).toBe(true);
  });

  it('renders the rest of a cut-off link as text', () => {
    // What follows "https://alleghenylandtrust." once the story is cut there.
    expect(
      toHtml(
        parseWith(
          'org/" target="_blank" rel="noopener noreferrer">Allegheny Land Trust</a> protects land.',
        ),
      ),
    ).toBe(
      'org/&quot; target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot;&gt;Allegheny Land Trust protects land.',
    );
  });
});

describe('parseSafeHtml', () => {
  const documentHtml =
    '<h2 id="x">Title</h2><ul class="l"><li>One</li></ul><table><tbody><tr><td rowspan="2">A</td></tr></tbody></table><sub>2</sub>';

  it('drops document tags by default', () => {
    expect(toHtml(parseSafeHtml(documentHtml))).toBe('TitleOneA<sub>2</sub>');
  });

  it('keeps document tags without attributes with allowDocumentTags', () => {
    expect(
      toHtml(parseSafeHtml(documentHtml, { allowDocumentTags: true })),
    ).toBe(
      '<h2>Title</h2><ul><li>One</li></ul><table><tbody><tr><td>A</td></tr></tbody></table><sub>2</sub>',
    );
  });

  it('parseSafeText parses strings and returns elements as they are', () => {
    const element = <span className="x">JSX</span>;
    expect(parseSafeText(element)).toBe(element);
    expect(
      toHtml(parseSafeText('<b onclick="x()">Name</b><script>x()</script>')),
    ).toBe('<b>Name</b>');
  });

  it.each([
    'A plain story.',
    'A story. With several sentences! And questions?',
    'Ampersands & quotes " and \' and <3 and a < b > c.',
    'Encoded &amp; entities &lt;b&gt; stay text.',
    '   leading and trailing spaces   ',
    '',
  ])('renders plain text as html-react-parser did: %s', text => {
    expect(toHtml(parseSafeHtml(text))).toBe(toHtml(parse(text)));
  });

  it('renders the payloads safely', () => {
    expect(toHtml(parseSafeHtml(PAYLOADS.join('\n')))).not.toMatch(FORBIDDEN);
  });
});

describe('getSafeLinkHref', () => {
  it.each([
    [
      'https://example.org/methodology.pdf',
      'https://example.org/methodology.pdf',
    ],
    ['  http://example.org ', 'http://example.org'],
    ['mailto:info@example.org', 'mailto:info@example.org'],
    ['/project/C02-003', '/project/C02-003'],
    ['/credit-classes/C02', '/credit-classes/C02'],
    ['\n/profiles/regen1abc/portfolio\t', '/profiles/regen1abc/portfolio'],
    ['\u00a0https://example.org', 'https://example.org'],
    ['\ufeff/project/C02-003\u2028', '/project/C02-003'],
  ])('keeps %j', (href, expected) => {
    expect(getSafeLinkHref(href)).toBe(expected);
  });

  it.each([
    undefined,
    null,
    '',
    '   ',
    'javascript:alert(1)',
    ' JavaScript:alert(1)',
    'java\tscript:alert(1)',
    '\u0001javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
    '//evil.example',
    '/\\evil.example',
    '/\t/evil.example',
    '\u00a0//evil.example',
    '\\\\evil.example',
    'evil.example',
    'ftp://example.org',
  ])('refuses %j', href => {
    expect(getSafeLinkHref(href)).toBeUndefined();
  });

  it.each([
    { '@type': 'schema:URL', '@value': 'https://example.org' },
    ['https://example.org'],
    42,
  ])('gives no link for a value that is not a string: %j', href => {
    expect(getSafeLinkHref(href as unknown as string)).toBeUndefined();
  });
});
