import { Grid } from '@mui/material';

import OutlinedButton from 'web-components/src/components/buttons/OutlinedButton';
import EyeIcon from 'web-components/src/components/icons/EyeIcon';
import { getSafeLinkHref } from 'web-components/src/utils/safeHtml';

type Props = {
  href: string;
  label: string;
};

export const DetailsSectionButton = ({ href, label }: Props) => {
  // href comes from credit class metadata (schema:url).
  const safeHref = getSafeLinkHref(href);
  if (!safeHref) return null;

  return (
    <Grid item sx={{ flexBasis: { xs: '100%', tablet: 'auto' } }}>
      <OutlinedButton
        sx={{ width: '100%' }}
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<EyeIcon />}
      >
        {label}
      </OutlinedButton>
    </Grid>
  );
};
