import React from 'react';
import { Box } from '@mui/material';

import SmallArrowIcon from 'web-components/src/components/icons/SmallArrowIcon';
import {
  getSafeLinkHref,
  parseSafeText,
} from 'web-components/src/utils/safeHtml';

import { Link } from './Link';

export interface LinkWithArrowProps {
  href?: string | null;
  label: string | JSX.Element;
  className?: string;
  target?: '_blank' | '_self';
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
