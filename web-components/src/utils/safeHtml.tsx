import React from 'react';
import parse, {
  DOMNode,
  domToReact,
  Element,
  HTMLReactParserOptions,
} from 'html-react-parser';

/**
 * Elements rendered as such. Every attribute is dropped, except `href` and
 * `target` on links.
 */
const TEXT_TAGS = ['a', 'p', 'br', 'strong', 'em', 'b', 'i', 'sub', 'sup'];

/**
 * Elements also kept for documents (e.g. the HTML that mammoth makes from a
 * .docx), without attributes.
 */
const DOCUMENT_TAGS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'table',
  'caption',
  'thead',
  'tbody',
  'tfoot',
  'tr',
  'th',
  'td',
];

/**
 * Elements dropped together with their content. Any other element that isn't
 * allowed is dropped too, but its text is kept.
 */
const DROPPED_WITH_CONTENT = new Set(['script', 'style']);

const SAFE_HREF = /^(https?:\/\/|mailto:)/i;

export function isSafeHref(href?: string): boolean {
  return !!href && SAFE_HREF.test(href.trim());
}

/**
 * Returns the href as the browser will read it (spaces, including Unicode
 * spaces, and control characters at the ends and tabs and newlines inside
 * removed), if it's an http(s) or mailto URL or a path on this site. Paths
 * starting with // or /\ are refused: browsers read them as links to another
 * site.
 * Use it for any href that users can write (metadata schema:url, profile
 * website and social links...), so a javascript: URL can't get through.
 * Anything that isn't a string gives no link: metadata can hold a URL as
 * {"@type": "schema:URL", "@value": ...} when it hasn't been compacted.
 */
export function getSafeLinkHref(href?: string | null): string | undefined {
  if (!href || typeof href !== 'string') return undefined;
  const normalized = href
    .replace(/[\t\n\r]/g, '')
    .replace(/^[\u0000-\u0020]+|[\u0000-\u0020]+$/g, '')
    // Unicode spaces (no-break space, BOM...), which browsers would keep and
    // read as part of a relative URL.
    .trim();
  const isSitePath = /^\/(?![/\\])/.test(normalized);
  return isSafeHref(normalized) || isSitePath ? normalized : undefined;
}

/** html-react-parser keeps the attribute names' case: `HREF` stays `HREF`. */
function getAttribute(element: Element, name: string): string | undefined {
  const key = Object.keys(element.attribs).find(
    attribute => attribute.toLowerCase() === name,
  );
  return key === undefined ? undefined : element.attribs[key];
}

function isElement(node: DOMNode): node is Element {
  // domhandler gives <script> and <style> their own node types.
  return node.type === 'tag' || node.type === 'script' || node.type === 'style';
}

function createSafeHtmlOptions(
  allowedTags: readonly string[],
): HTMLReactParserOptions {
  const allowed = new Set(allowedTags);
  const options: HTMLReactParserOptions = {
    replace(node) {
      // Text is rendered by React, so it's escaped. Returning nothing keeps
      // html-react-parser's own handling of it.
      if (node.type === 'text') return undefined;
      // Comments, doctypes, CDATA, processing instructions.
      if (!isElement(node)) return <></>;

      const name = node.name.toLowerCase();
      if (DROPPED_WITH_CONTENT.has(name)) return <></>;

      const children = node.children.length
        ? domToReact(node.children as DOMNode[], options)
        : undefined;

      if (!allowed.has(name)) return <>{children}</>;

      if (name === 'a') {
        const href = getAttribute(node, 'href');
        const target = getAttribute(node, 'target');
        return (
          <a
            href={isSafeHref(href) ? href?.trim() : undefined}
            target={
              target?.trim().toLowerCase() === '_blank' ? '_blank' : undefined
            }
            rel="noopener noreferrer"
          >
            {children}
          </a>
        );
      }

      return React.createElement(name, null, children);
    },
  };
  return options;
}

/**
 * html-react-parser options that sanitize the HTML: see parseSafeHtml.
 * Exported to use with domToReact on an already parsed DOM.
 */
export const safeHtmlOptions = createSafeHtmlOptions(TEXT_TAGS);
export const safeDocumentHtmlOptions = createSafeHtmlOptions([
  ...TEXT_TAGS,
  ...DOCUMENT_TAGS,
]);

/**
 * Parses HTML written by users (project stories, descriptions...) into React
 * elements, keeping only a, p, br, strong, em, b, i, sub and sup (and with
 * allowDocumentTags, headings, lists and tables).
 * Links keep only an http(s) or mailto href, and target="_blank".
 * script and style are dropped with their content; any other element is
 * dropped but its text is kept, as plain text.
 */
export function parseSafeHtml(
  html: string,
  { allowDocumentTags = false }: { allowDocumentTags?: boolean } = {},
): ReturnType<typeof domToReact> {
  return parse(
    html,
    allowDocumentTags ? safeDocumentHtmlOptions : safeHtmlOptions,
  );
}

/**
 * Same as parseText (utils/textParser), for text that users can write: a
 * string is parsed with parseSafeHtml, an element is returned as is.
 */
export function parseSafeText(
  content: string | JSX.Element,
): ReturnType<typeof domToReact> | JSX.Element {
  return typeof content === 'string' ? parseSafeHtml(content) : content;
}
