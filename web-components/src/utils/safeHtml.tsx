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
const ALLOWED_TAGS = new Set(['a', 'p', 'br', 'strong', 'em', 'b', 'i']);

/**
 * Elements dropped together with their content. Any other element that isn't
 * in ALLOWED_TAGS is dropped too, but its text is kept.
 */
const DROPPED_WITH_CONTENT = new Set(['script', 'style']);

const SAFE_HREF = /^(https?:\/\/|mailto:)/i;

export function isSafeHref(href?: string): boolean {
  return !!href && SAFE_HREF.test(href.trim());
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

/**
 * html-react-parser options that sanitize the HTML: see parseSafeHtml.
 * Exported to use with domToReact on an already parsed DOM.
 */
export const safeHtmlOptions: HTMLReactParserOptions = {
  replace(node) {
    // Text is rendered by React, so it's escaped. Returning nothing keeps
    // html-react-parser's own handling of it.
    if (node.type === 'text') return undefined;
    // Comments, doctypes, CDATA, processing instructions.
    if (!isElement(node)) return <></>;

    const name = node.name.toLowerCase();
    if (DROPPED_WITH_CONTENT.has(name)) return <></>;

    const children = node.children.length
      ? domToReact(node.children as DOMNode[], safeHtmlOptions)
      : undefined;

    if (!ALLOWED_TAGS.has(name)) return <>{children}</>;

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

/**
 * Parses HTML written by users (project stories, descriptions...) into React
 * elements, keeping only a, p, br, strong, em, b and i.
 * Links keep only an http(s) or mailto href, and target="_blank".
 * script and style are dropped with their content; any other element is
 * dropped but its text is kept, as plain text.
 */
export function parseSafeHtml(html: string): ReturnType<typeof domToReact> {
  return parse(html, safeHtmlOptions);
}
