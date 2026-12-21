import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';

import { Flex } from 'web-components/src/components/box';
import { Body, Label } from 'web-components/src/components/typography';
import { getSafeLinkHref } from 'web-components/src/utils/safeHtml';

import { ApprovedMethodologies } from 'lib/db/types/json-ld/methodology';

import { Link, LinkWithArrow } from 'components/atoms';
import { MetaDetail } from 'components/molecules';

import { MAX_METHODOLOGIES_LINKS } from './CreditClassDetails.constants';

const ApprovedMethodologiesList: React.FC<
  React.PropsWithChildren<{
    methodologyList?: ApprovedMethodologies;
  }>
> = ({ methodologyList }) => {
  const { _ } = useLingui();
  if (!methodologyList) return null;

  const methodologies = methodologyList?.['schema:itemListElement'];
  // Written in the credit class metadata.
  const methodologyListUrl = getSafeLinkHref(methodologyList?.['schema:url']);
  const count = methodologies?.length;

  if (!count || count < 1) return null;

  return (
    <MetaDetail
      label={_(msg`approved methodologies`)}
      customContent={
        <Flex flexDirection="column">
          {methodologies.slice(0, MAX_METHODOLOGIES_LINKS).map(methodologie => {
            return (
              <Body
                key={methodologie?.['schema:name']}
                size="xl"
                styleLinks={false}
              >
                <LinkWithArrow
                  href={methodologie?.['schema:url']}
                  label={methodologie?.['schema:name']}
                />
              </Body>
            );
          })}
          {count > MAX_METHODOLOGIES_LINKS && methodologyListUrl && (
            <Link
              sx={{
                display: 'flex',
                alignItems: 'center',
                color: 'secondary.main',
              }}
              href={methodologyListUrl}
              target="_blank"
            >
              <Label sx={{ fontSize: [16], mt: 2 }}>
                <Trans>+ {count - MAX_METHODOLOGIES_LINKS} more</Trans>
              </Label>
            </Link>
          )}
        </Flex>
      }
    />
  );
};

export { ApprovedMethodologiesList };
