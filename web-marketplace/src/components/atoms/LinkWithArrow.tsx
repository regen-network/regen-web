import React from 'react';
import { Box } from '@mui/material';

import SmallArrowIcon from 'web-components/src/components/icons/SmallArrowIcon';
import { isSafeHref, parseSafeText } from 'web-components/src/utils/safeHtml';

import { Link } from './Link';

export interface LinkWithArrowProps {
  href?: string | null;
  label: string | JSX.Element;
  className?: string;
  target?: '_blank' | '_self';
}

/**
 * Returns the href as the browser will read it (spaces, including Unicode
 * spaces, and control characters at the ends and tabs and newlines inside
 * removed), if it's an http(s) or
 * mailto URL or a path on this site. Paths starting with // or /\ are refused:
 * browsers read them as links to another site.
 * href and label can come from metadata written by users (schema:url and
 * schema:name), so a javascript: URL or HTML must not get through.
 */
export function getSafeLinkHref(href?: string | null): string | undefined {
  if (!href) return undefined;
  const normalized = href
    .replace(/[\t\n\r]/g, '')
    .replace(/^[\u0000-\u0020]+|[\u0000-\u0020]+$/g, '')
    // Unicode spaces (no-break space, BOM...), which browsers would keep and
    // read as part of a relative URL.
    .trim();
  const isSitePath = /^\/(?![/\\])/.test(normalized);
  return isSafeHref(normalized) || isSitePath ? normalized : undefined;
}

/**
 * Renders a Link component with an arrow icon at the end.
 * If no href is provided, or if it isn't safe (see getSafeLinkHref), it just
 * returns the styled text label.
 */
const LinkWithArrow: React.FC<React.PropsWithChildren<LinkWithArrowProps>> = ({
  href,
  label,
  className,
  target,
}) => {
  const safeHref = getSafeLinkHref(href);
  const defaultTarget = safeHref?.startsWith('/') ? '_self' : '_blank';

  return (
    <>
      {safeHref ? (
        <Link
          href={safeHref}
          className={className}
          target={target || defaultTarget}
          rel="noreferrer"
        >
          {parseSafeText(label)}
          <SmallArrowIcon
            className="text-brand-400"
            sx={{ ml: 2, mb: 0.3, height: 9, width: 13 }}
          />
        </Link>
      ) : (
        <Box className={className}>{parseSafeText(label)}</Box>
      )}
    </>
  );
};

export { LinkWithArrow };
