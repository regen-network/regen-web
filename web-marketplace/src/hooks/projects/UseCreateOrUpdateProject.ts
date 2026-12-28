import { useCallback } from 'react';
import {
  ApolloClient,
  NormalizedCacheObject,
  useApolloClient,
} from '@apollo/client';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAtom, useSetAtom } from 'jotai';
import {
  unlinkedProjectPageKey,
  unlinkedProjectPagesAtom,
} from 'legacy-pages/ProjectCreate/ProjectCreate.store';
import { useProjectEditContext } from 'legacy-pages/ProjectEdit';
import { omit } from 'lodash';

import {
  ProjectPatch,
  useCreateProjectMutation,
  useUpdateProjectByIdMutation,
} from 'generated/graphql';
import { errorBannerTextAtom } from 'lib/atoms/error.atoms';
import { useAuth } from 'lib/auth/auth';
import {
  linkProjectOnChainId,
  LinkProjectOnChainIdError,
} from 'lib/db/api/projects';
import { getAccountProjectsByIdQueryKey } from 'lib/queries/react-query/registry-server/graphql/getAccountProjectsByIdQuery/getAccountProjectsByIdQuery.utils';
import { getCreditClassByOnChainIdQuery } from 'lib/queries/react-query/registry-server/graphql/getCreditClassByOnChainIdQuery/getCreditClassByOnChainIdQuery';
import { getUnanchoredProjectBaseMetadata } from 'lib/rdf';

// What the GraphQL API answers when a project row doesn't exist or the user
// can't update it
const isPageGone = (e: unknown): boolean =>
  // eslint-disable-next-line lingui/no-unlocalized-strings
  e instanceof Error && e.message.includes('No values were updated');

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
  const [unlinkedProjectPages, setUnlinkedProjectPages] = useAtom(
    unlinkedProjectPagesAtom,
  );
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
              // The page of an on-chain project is public: saving it from its
              // edit page also publishes it. This finishes a page whose
              // publish failed after it was linked, and pages created for
              // projects made outside the marketplace (e.g. CLI).
              projectPatch:
                isEdit && onChainProject
                  ? { ...projectPatch, published: true }
                  : projectPatch,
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
        const pageKey = activeAccountId
          ? unlinkedProjectPageKey(activeAccountId, onChainProject.id)
          : undefined;
        let projectId: string | undefined = pageKey
          ? unlinkedProjectPages[pageKey]
          : undefined;
        if (projectId && pageKey) {
          try {
            await updateProject({
              variables: { input: { id: projectId, projectPatch } },
            });
          } catch (e) {
            // Start over only if the page is gone or the user can no longer
            // edit it. After any other error (e.g. offline), the next try
            // saves this page again rather than creating a second one.
            if (isPageGone(e))
              setUnlinkedProjectPages(pages => omit(pages, pageKey));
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
          if (projectId && pageKey) {
            const createdId = projectId;
            setUnlinkedProjectPages(pages => ({
              ...pages,
              [pageKey]: createdId,
            }));
          }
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
          if (pageKey) setUnlinkedProjectPages(pages => omit(pages, pageKey));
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
      setUnlinkedProjectPages,
      unlinkedProjectPages,
      updateProject,
    ],
  );

  return { createOrUpdateProject };
};
