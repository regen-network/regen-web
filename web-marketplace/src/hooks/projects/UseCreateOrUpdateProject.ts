import { useCallback } from 'react';
import {
  ApolloClient,
  NormalizedCacheObject,
  useApolloClient,
} from '@apollo/client';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { useProjectEditContext } from 'legacy-pages/ProjectEdit';

import {
  ProjectPatch,
  useCreateProjectMutation,
  useUpdateProjectByIdMutation,
} from 'generated/graphql';
import { errorBannerTextAtom } from 'lib/atoms/error.atoms';
import { useAuth } from 'lib/auth/auth';
import {
  clearUnlinkedProjectPage,
  getUnlinkedProjectPage,
  setUnlinkedProjectPage,
} from 'lib/db/api/pendingProjectLinks';
import {
  linkProjectOnChainId,
  LinkProjectOnChainIdError,
} from 'lib/db/api/projects';
import { getAccountProjectsByIdQueryKey } from 'lib/queries/react-query/registry-server/graphql/getAccountProjectsByIdQuery/getAccountProjectsByIdQuery.utils';
import { getCreditClassByOnChainIdQuery } from 'lib/queries/react-query/registry-server/graphql/getCreditClassByOnChainIdQuery/getCreditClassByOnChainIdQuery';
import { getUnanchoredProjectBaseMetadata } from 'lib/rdf';

type CreateOrUpdateProjectParams = {
  offChainProjectId?: string;
  projectPatch: ProjectPatch;
};

export const useCreateOrUpdateProject = () => {
  const { _ } = useLingui();
  const setErrorBannerText = useSetAtom(errorBannerTextAtom);
  const graphqlClient =
    useApolloClient() as ApolloClient<NormalizedCacheObject>;
  const reactQueryClient = useQueryClient();
  const { isEdit, onChainProject } = useProjectEditContext();
  const [updateProject] = useUpdateProjectByIdMutation();
  const [createProject] = useCreateProjectMutation();
  // The session account: the database only accepts it as the new project's admin
  const { activeAccountId } = useAuth();
  const { data: classData } = useQuery(
    getCreditClassByOnChainIdQuery({
      client: graphqlClient,
      onChainId: onChainProject?.classId as string,
      enabled: !!onChainProject?.classId && !!graphqlClient,
    }),
  );

  const createOrUpdateProject = useCallback(
    async ({
      offChainProjectId,
      projectPatch,
    }: CreateOrUpdateProjectParams): Promise<string | undefined> => {
      if (offChainProjectId) {
        await updateProject({
          variables: {
            input: {
              id: offChainProjectId,
              projectPatch,
            },
          },
        });
      } else if (isEdit && onChainProject) {
        // On chain project created outside of Regen Marketplace (e.g., via CLI)
        // that doesn't have an off chain project yet
        if (projectPatch.metadata) {
          projectPatch.metadata = getUnanchoredProjectBaseMetadata(
            projectPatch.metadata,
            onChainProject.id,
          );
        }
        // The new project is linked to the on-chain project by regen-server,
        // which checks that the user is the on-chain project admin. If an
        // earlier try created the project but couldn't link it, that project
        // is saved and linked instead of creating another one.
        let projectId = activeAccountId
          ? getUnlinkedProjectPage(activeAccountId, onChainProject.id)
          : undefined;
        if (projectId && activeAccountId) {
          try {
            await updateProject({
              variables: { input: { id: projectId, projectPatch } },
            });
          } catch (e) {
            // e.g. linked or changed meanwhile: the next try starts over
            clearUnlinkedProjectPage(activeAccountId, onChainProject.id);
            throw e;
          }
        } else {
          const createRes = await createProject({
            variables: {
              input: {
                project: {
                  creditClassId:
                    classData?.data?.creditClassByOnChainId?.id || undefined,
                  adminAccountId: activeAccountId,
                  ...projectPatch,
                },
              },
            },
          });
          projectId = createRes?.data?.createProject?.project?.id;
          if (projectId && activeAccountId)
            setUnlinkedProjectPage(
              activeAccountId,
              onChainProject.id,
              projectId,
            );
        }
        if (projectId) {
          try {
            await linkProjectOnChainId({
              projectId,
              onChainId: onChainProject.id,
              reactQueryClient,
            });
          } catch (e) {
            const error =
              e instanceof LinkProjectOnChainIdError && e.status === 403
                ? _(
                    msg`Only the admin of project ${onChainProject.id} on chain can create its project page.`,
                  )
                : _(
                    msg`Project ${onChainProject.id} could not be linked to its project page. Please try again later or contact support.`,
                  );
            setErrorBannerText(error);
            throw new Error(error);
          }
          if (activeAccountId)
            clearUnlinkedProjectPage(activeAccountId, onChainProject.id);
          await reactQueryClient.invalidateQueries({
            queryKey: getAccountProjectsByIdQueryKey({
              id: activeAccountId,
            }),
            refetchType: 'all',
          });
          return projectId;
        }
      }
    },
    [
      _,
      activeAccountId,
      classData?.data?.creditClassByOnChainId?.id,
      createProject,
      isEdit,
      onChainProject,
      reactQueryClient,
      setErrorBannerText,
      updateProject,
    ],
  );

  return { createOrUpdateProject };
};
