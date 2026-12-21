import { ReactNode } from 'react';
import { Box } from '@mui/material';

import { LinkType } from '../../../types/shared/linkType';
import { getSafeLinkHref } from '../../../utils/safeHtml';

type Props = {
  children: ReactNode;
  link: LinkType;
};

export const LinkWrapper = ({ link, children }: Props) => {
  // link.href can come from metadata written by users (schema:url).
  const href = getSafeLinkHref(link.href);
  const hasLink = !!href;

  return (
    <>
      {hasLink && (
        <Box
          component="a"
          href={href}
          target="_blank"
          rel="noreferrer"
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {children}
        </Box>
      )}
      {!hasLink && <>{children}</>}
    </>
  );
};
