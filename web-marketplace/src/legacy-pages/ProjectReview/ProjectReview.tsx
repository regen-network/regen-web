import React, { useMemo, useRef, useState } from 'react';
import ReactPlayer from 'react-player';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ApolloClient,
  NormalizedCacheObject,
  useApolloClient,
} from '@apollo/client';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { Box, Card, CardMedia, useMediaQuery, useTheme } from '@mui/material';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';
import { useProjectSaveAndExit } from 'legacy-pages/ProjectCreate/hooks/useProjectSaveAndExit';
import { unlinkedOnChainProjectsAtom } from 'legacy-pages/ProjectCreate/ProjectCreate.store';
import { OMITTED_METADATA_KEYS } from 'legacy-pages/ProjectMetadata/ProjectMetadata.config';
import { omit } from 'lodash';
import { getAccountAssignment } from 'utils/rbam.utils';

import ErrorBanner from 'web-components/src/components/banner/ErrorBanner';
import { ReviewCard } from 'web-components/src/components/cards/ReviewCard/ReviewCard';
import { ItemDisplay } from 'web-components/src/components/cards/ReviewCard/ReviewCard.ItemDisplay';
import { Photo } from 'web-components/src/components/cards/ReviewCard/ReviewCard.Photo';
import { ProcessingModal } from 'web-components/src/components/modal/ProcessingModal';
import { TxErrorModal } from 'web-components/src/components/modal/TxErrorModal';
import { Body } from 'web-components/src/components/typography';

import { selectedLanguageAtom } from 'lib/atoms/languageSwitcher.atoms';
import { useAuth } from 'lib/auth/auth';
import {
  BLOCKCHAIN_RECORD,
  EDIT_TEXT,
  FILE_DROP_LOCATION_TEXT,
  PROCESSING_MODAL_BODY,
  PROCESSING_MODAL_TITLE,
  SEE_LESS,
  SEE_MORE,
  TX_ERROR_MODAL_TITLE,
} from 'lib/constants/shared.constants';
import { ProjectMetadataLD } from 'lib/db/types/json-ld';
import { PROJECTS_QUERY_KEY } from 'lib/queries/react-query/ecocredit/getProjectsQuery/getProjectsQuery.constants';
import { getDaoByAddressWithAssignmentsQuery } from 'lib/queries/react-query/registry-server/graphql/getDaoByAddressWithAssignmentsQuery/getDaoByAddressWithAssignmentsQuery';
import { getProjectByIdQuery } from 'lib/queries/react-query/registry-server/graphql/getProjectByIdQuery/getProjectByIdQuery';
import { getAnchoredProjectMetadata, getAreaUnit, qudtUnit } from 'lib/rdf';

import {
  STORY_LABEL,
  STORY_TITLE_LABEL,
  SUMMARY_LABEL,
} from 'components/organisms/DescriptionForm/DescriptionForm.constants';
import {
  GALLERY_PHOTOS,
  MAIN_PHOTO,
} from 'components/organisms/MediaForm/MediaForm.constants';
import { useProjectOrgDao } from 'hooks/useProjectOrgDao';

import { Link } from '../../components/atoms';
import { ProjectPageFooter } from '../../components/molecules';
import { OnboardingFormTemplate } from '../../components/templates';
import useMsgClient from '../../hooks/useMsgClient';
import { getHashUrl } from '../../lib/block-explorer';
import { isVCSCreditClass } from '../../lib/ecocredit/api';
import { getAccountProjectsByIdQueryKey } from '../../lib/queries/react-query/registry-server/graphql/getAccountProjectsByIdQuery/getAccountProjectsByIdQuery.utils';
import { useCreateProjectContext } from '../ProjectCreate';
import { useGetJurisdiction } from './hooks/useGetJurisdiction';
import { useHandleTxDelivered } from './hooks/useHandleTxDelivered';
import { useProjectCreateSubmit } from './hooks/useProjectCreateSubmit';
import { STORY_PHOTO, STORY_VIDEO } from './ProjectReview.constants';
import { getProjectReferenceID } from './ProjectReview.util';
import { VCSMetadata } from './ProjectReview.VCSMetadata';

export const ProjectReview: React.FC<React.PropsWithChildren<unknown>> = () => {
  const { _ } = useLingui();
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { setDeliverTxResponse } = useCreateProjectContext();
  const graphqlClient =
    useApolloClient() as ApolloClient<NormalizedCacheObject>;
  const reactQueryClient = useQueryClient();
  const { activeAccountId } = useAuth();
  const [selectedLanguage] = useAtom(selectedLanguageAtom);

  const { data, isLoading } = useQuery(
    getProjectByIdQuery({
      client: graphqlClient,
      languageCode: selectedLanguage,
      id: projectId,
    }),
  );

  const project = data?.data?.projectById;
  const organizationDao = useProjectOrgDao({
    projectOrgId: project?.organizationProjectByProjectId?.organizationId,
  });

  const { data: assignmentsData } = useQuery(
    getDaoByAddressWithAssignmentsQuery({
      client: graphqlClient,
      enabled: !!graphqlClient && !!organizationDao?.address,
      address: organizationDao?.address as string,
    }),
  );
  const assignments =
    assignmentsData?.daoByAddress?.assignmentsByDaoAddress?.nodes;
  const assignment = useMemo(
    () =>
      getAccountAssignment({
        accountId: activeAccountId,
        assignments,
      }),
    [activeAccountId, assignments],
  );

  const organizationRole = assignment?.roleName;

  const [txModalTitle, setTxModalTitle] = useState<string | undefined>();
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  // Linking and publishing a project already created on chain (no transaction)
  const [isFinishing, setIsFinishing] = useState(false);
  // Also set before the next render, so a double click sends one request
  const finishingRef = useRef(false);
  const [bannerError, setBannerError] = useState('');

  const closeSubmitModal = (): void => setIsSubmitModalOpen(false);

  const handleTxQueued = (): void => {
    setIsSubmitModalOpen(true);
  };

  const handleTxModalClose = (): void => {
    setTxModalTitle(undefined);
    setDeliverTxResponse(undefined);
    setError(undefined);
  };

  const handleError = (): void => {
    closeSubmitModal();
    setTxModalTitle(_(msg`MsgCreateProject Error`));
  };

  const editPath = `/project-pages/${projectId}`;
  const metadata = project?.metadata as ProjectMetadataLD;
  const jurisdiction = useGetJurisdiction({ metadata });

  const { handleTxDelivered, linkAndPublish } = useHandleTxDelivered({
    setDeliverTxResponse,
    organizationRole,
    organizationDao,
    projectAdminDaoAddress: project?.adminDaoAddress,
    editPath,
    metadata,
  });
  const projectDaoAddress = project?.adminDaoAddress;
  const organizationDaoAddress = organizationDao?.address;
  const { signAndBroadcast, wallet, error, setError, deliverTxResponse } =
    useMsgClient(handleTxQueued, handleTxDelivered, handleError);
  const { projectCreateSubmit } = useProjectCreateSubmit({
    signAndBroadcast,
    walletAddress: wallet?.address,
    organizationRole,
    organizationDaoAddress,
    organizationRbamAddress: organizationDao?.daoRbamAddress,
    // Project DAO address is stored in DB after migration in BasicInfoForm
    // We get it from the project data via adminDaoAddress field
    projectDaoAddress,
  });

  const saveAndExit = useProjectSaveAndExit();

  const creditClassId = metadata?.['regen:creditClassId'];
  const isVCS = isVCSCreditClass(creditClassId);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const txHash = deliverTxResponse?.transactionHash;
  const txHashUrl = getHashUrl(txHash);
  const referenceId = getProjectReferenceID(metadata, creditClassId);

  const previewPhoto = metadata?.['regen:previewPhoto'];
  const galleryPhotos = metadata?.['regen:galleryPhotos'] ?? [];
  const storyMedia = metadata?.['regen:storyMedia'];
  const isVideo = storyMedia?.['@type'] === 'schema:VideoObject';
  const isImage = storyMedia?.['@type'] === 'schema:ImageObject';

  // The on-chain project was created by an earlier try, but linking or
  // publishing failed. The page has its on-chain ID if only publishing failed
  // (seen from any browser); this browser also remembers it if linking failed.
  const unlinkedOnChainProjects = useAtomValue(unlinkedOnChainProjectsAtom);
  const unlinkedOnChainId =
    projectId && (project?.onChainId || unlinkedOnChainProjects[projectId]);
  // Publishing again doesn't send a transaction, so the fields stored on chain
  // can't change until the project is published (then from its edit page).
  const editOnChainFields = (step: string) =>
    unlinkedOnChainId ? undefined : () => navigate(`${editPath}/${step}`);

  const submit = async (): Promise<void> => {
    // Finish the earlier try instead of creating another on-chain project
    if (unlinkedOnChainId) {
      if (finishingRef.current) return;
      finishingRef.current = true;
      setIsFinishing(true);
      setBannerError('');
      try {
        await linkAndPublish(unlinkedOnChainId);
      } catch (e) {
        setBannerError(e instanceof Error ? e.message : String(e));
      } finally {
        finishingRef.current = false;
        setIsFinishing(false);
      }
      return;
    }
    if (!jurisdiction) {
      setBannerError(
        _(
          msg`Error getting ISO string for jurisdiction. Please edit your location.`,
        ),
      );
      return;
    }
    const adminAddress =
      projectDaoAddress && organizationDaoAddress
        ? organizationDaoAddress
        : wallet?.address;

    await projectCreateSubmit({
      classId: creditClassId || '',
      admin: adminAddress || '',
      metadata: getAnchoredProjectMetadata(metadata, creditClassId),
      jurisdiction: jurisdiction || '',
      referenceId,
    });
    await reactQueryClient.invalidateQueries({
      queryKey: getAccountProjectsByIdQueryKey({
        id: activeAccountId,
      }),
    });
    await reactQueryClient.invalidateQueries({
      queryKey: [PROJECTS_QUERY_KEY],
    });
  };

  return (
    <OnboardingFormTemplate
      activeStep={1}
      title={_(msg`Review`)}
      loading={isLoading}
    >
      {unlinkedOnChainId && (
        <Body size="md" sx={{ mt: [8, 10] }}>
          <Trans>
            Project {unlinkedOnChainId} was already created on chain. Publish to
            finish. Its name, size, location, roles and metadata can be changed
            from its edit page once it is published.
          </Trans>
        </Body>
      )}
      <ReviewCard
        title={_(msg`Basic Info`)}
        onEditClick={editOnChainFields('basic-info')}
        editText={_(EDIT_TEXT)}
        sx={{ mt: [8, 10] }}
      >
        <ItemDisplay name={_(msg`Name`)}>
          {metadata?.['schema:name']}
        </ItemDisplay>
        <ItemDisplay name={_(msg`Size`)}>
          {metadata?.['regen:projectSize']?.['qudt:numericValue'] || '-'}{' '}
          {getAreaUnit(
            _,
            metadata?.['regen:projectSize']?.['qudt:unit'] as qudtUnit,
            metadata?.['regen:projectSize']?.['qudt:numericValue'],
          )}
        </ItemDisplay>
      </ReviewCard>
      <ReviewCard
        title={_(msg`Location`)}
        editText={_(EDIT_TEXT)}
        onEditClick={editOnChainFields('location')}
      >
        <ItemDisplay>
          {metadata?.['schema:location']?.['place_name']}
        </ItemDisplay>
        <ItemDisplay name={_(msg`Jurisdiction`)}>{jurisdiction}</ItemDisplay>
      </ReviewCard>
      <ReviewCard
        title={_(msg`Description`)}
        editText={_(EDIT_TEXT)}
        onEditClick={() => navigate(`${editPath}/description`)}
      >
        <ItemDisplay name={_(SUMMARY_LABEL)}>
          {metadata?.['schema:description']}
        </ItemDisplay>
        <ItemDisplay name={_(STORY_LABEL)}>
          {metadata?.['regen:story']}
        </ItemDisplay>
        <ItemDisplay name={_(STORY_TITLE_LABEL)}>
          {metadata?.['regen:storyTitle']}
        </ItemDisplay>
      </ReviewCard>
      <ReviewCard
        title={_(msg`Media`)}
        editText={_(EDIT_TEXT)}
        onEditClick={() => navigate(`${editPath}/media`)}
      >
        {previewPhoto?.['schema:url'] && (
          <ItemDisplay name={_(MAIN_PHOTO)}>
            {previewPhoto && (
              <Photo
                locationText={_(FILE_DROP_LOCATION_TEXT)}
                src={previewPhoto['schema:url']}
                credit={previewPhoto['schema:creditText']}
              />
            )}
          </ItemDisplay>
        )}
        {galleryPhotos?.length > 0 && (
          <ItemDisplay name={_(GALLERY_PHOTOS)}>
            {galleryPhotos?.map(
              photo =>
                photo && (
                  <Photo
                    locationText={_(FILE_DROP_LOCATION_TEXT)}
                    key={photo['schema:url']}
                    src={photo['schema:url']}
                    caption={photo['schema:caption']}
                    credit={photo['schema:creditText']}
                    sx={{ mb: 2.5 }}
                  />
                ),
            )}
          </ItemDisplay>
        )}
        {storyMedia?.['schema:url'] && (
          <ItemDisplay name={isVideo ? _(STORY_VIDEO) : _(STORY_PHOTO)}>
            <>
              {isVideo && (
                <Card>
                  <CardMedia
                    component={ReactPlayer}
                    url={storyMedia['schema:url']}
                    fallback={
                      <div>
                        <Trans>Loading video player...</Trans>
                      </div>
                    }
                    height={isMobile ? 216 : 293}
                    width="100%"
                  />
                </Card>
              )}
              {isImage && (
                <Photo
                  locationText={_(FILE_DROP_LOCATION_TEXT)}
                  src={storyMedia['schema:url']}
                  credit={storyMedia['schema:creditText']}
                />
              )}
            </>
          </ItemDisplay>
        )}
      </ReviewCard>
      <ReviewCard
        title={_(msg`Roles`)}
        editText={_(EDIT_TEXT)}
        onEditClick={editOnChainFields('roles')}
      >
        {metadata?.['regen:projectDeveloper'] && (
          <>
            <ItemDisplay name={_(msg`Project Developer`)}>
              {metadata?.['regen:projectDeveloper']?.['schema:name']}
            </ItemDisplay>
            <ItemDisplay>
              {metadata?.['regen:projectDeveloper']?.['schema:description']}
            </ItemDisplay>
          </>
        )}
      </ReviewCard>
      {!!creditClassId && (
        <ReviewCard
          title={_(msg`Metadata`)}
          editText={_(EDIT_TEXT)}
          onEditClick={editOnChainFields('metadata')}
        >
          {isVCS ? (
            <VCSMetadata metadata={metadata} />
          ) : (
            <Box
              sx={theme => ({
                backgroundColor: theme.palette.primary.main,
                maxHeight: theme.spacing(88),
                fontSize: theme.spacing(3.5),
                padding: theme.spacing(4),
                marginTop: theme.spacing(3.5),
                border: `1px solid ${theme.palette.grey[600]}`,
                overflowX: 'scroll',
                overflowY: 'scroll',
              })}
            >
              <pre>
                {!!metadata &&
                  JSON.stringify(
                    omit(metadata, OMITTED_METADATA_KEYS),
                    null,
                    2,
                  )}
              </pre>
            </Box>
          )}
        </ReviewCard>
      )}
      <ProjectPageFooter
        saveText="publish"
        onSave={submit}
        onPrev={() =>
          creditClassId && !unlinkedOnChainId
            ? navigate(`${editPath}/metadata`)
            : navigate(`${editPath}/media`)
        }
        isSubmitting={isSubmitModalOpen || isFinishing}
        saveAndExit={saveAndExit}
      />
      <ProcessingModal
        open={isSubmitModalOpen}
        onClose={closeSubmitModal}
        title={_(PROCESSING_MODAL_TITLE)}
        bodyText={_(PROCESSING_MODAL_BODY)}
      />
      {error && txModalTitle && (
        <TxErrorModal
          seeMoreText={_(SEE_MORE)}
          seeLessText={_(SEE_LESS)}
          error={error}
          open={!!error && (!!txModalTitle || !!deliverTxResponse)}
          onClose={handleTxModalClose}
          txHash={txHash || ''}
          txHashUrl={txHashUrl}
          cardTitle={txModalTitle}
          title={_(TX_ERROR_MODAL_TITLE)}
          linkComponent={Link}
          onButtonClick={handleTxModalClose}
          buttonTitle={_(msg`close`)}
          blockchainRecordText={_(BLOCKCHAIN_RECORD)}
        />
      )}
      {bannerError && <ErrorBanner text={bannerError} />}
    </OnboardingFormTemplate>
  );
};
