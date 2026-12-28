import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DeliverTxResponse } from '@cosmjs/stargate';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { unlinkedOnChainProjectsAtom } from 'legacy-pages/ProjectCreate/ProjectCreate.store';
import { omit } from 'lodash';
import {
  getAuthorizationId,
  updateProjectAdminAction,
  wrapRbamActions,
} from 'utils/rbam.utils';

import { Dao, useUpdateProjectByIdMutation } from 'generated/graphql';
import { useLedger } from 'ledger';
import { useAuth } from 'lib/auth/auth';
import { linkProjectOnChainId } from 'lib/db/api/projects';
import { ProjectMetadataLD } from 'lib/db/types/json-ld';
import { PROJECTS_QUERY_KEY } from 'lib/queries/react-query/ecocredit/getProjectsQuery/getProjectsQuery.constants';
import { getAccountProjectsByIdQueryKey } from 'lib/queries/react-query/registry-server/graphql/getAccountProjectsByIdQuery/getAccountProjectsByIdQuery.utils';
import { getProjectByIdKey } from 'lib/queries/react-query/registry-server/graphql/getProjectByIdQuery/getProjectByIdQuery.constants';
import { getUnanchoredProjectMetadata } from 'lib/rdf';
import { useWallet } from 'lib/wallet/wallet';

import { useMsgClient } from 'hooks';
import { useProjectOrgDao } from 'hooks/useProjectOrgDao';

import { getOnChainProjectId } from '../ProjectReview.util';

type UseHandleTxDeliveredParams = {
  setDeliverTxResponse: (
    deliverTxResponse?: DeliverTxResponse | undefined,
  ) => void;
  organizationRole?: string;
  organizationDao?: ReturnType<typeof useProjectOrgDao>;
  projectAdminDaoAddress?: string | null;
  editPath: string;
  metadata: ProjectMetadataLD;
};

export const useHandleTxDelivered = ({
  setDeliverTxResponse,
  organizationRole,
  organizationDao,
  projectAdminDaoAddress,
  editPath,
  metadata,
}: UseHandleTxDeliveredParams) => {
  const { _ } = useLingui();
  const { wallet } = useWallet();
  const { signingCosmWasmClient } = useLedger();
  const { projectId } = useParams();
  const [updateProject] = useUpdateProjectByIdMutation();
  const navigate = useNavigate();
  const { signAndBroadcast } = useMsgClient();
  const reactQueryClient = useQueryClient();
  const { activeAccountId } = useAuth();
  const setUnlinkedOnChainProjects = useSetAtom(unlinkedOnChainProjectsAtom);

  /**
   * Links the project to its on-chain project, then publishes it. Publishing
   * again after a failure calls this directly, without creating another
   * on-chain project.
   */
  const linkAndPublish = useCallback(
    async (projectOnChainId: string): Promise<void> => {
      if (!projectId) return;
      // Link the project to its on-chain ID first: if this fails, the
      // project stays an unpublished draft. Only regen-server can set it,
      // after checking that the user is the on-chain project admin.
      try {
        await linkProjectOnChainId({
          projectId,
          onChainId: projectOnChainId,
          reactQueryClient,
        });
      } catch (e) {
        throw new Error(
          _(
            msg`Project ${projectOnChainId} was created on chain, but it could not be linked to its project page. Please try again later or contact support.`,
          ),
        );
      }

      // Then publish the project in the DB
      await updateProject({
        variables: {
          input: {
            id: projectId,
            projectPatch: {
              published: true,
              metadata: getUnanchoredProjectMetadata(
                metadata,
                projectOnChainId,
              ),
            },
          },
        },
      });
      setUnlinkedOnChainProjects(projects => omit(projects, projectId));
      // The project and the lists that show it, also after a retry
      await Promise.all([
        reactQueryClient.invalidateQueries({
          queryKey: getProjectByIdKey(projectId),
        }),
        reactQueryClient.invalidateQueries({
          queryKey: getAccountProjectsByIdQueryKey({ id: activeAccountId }),
        }),
        reactQueryClient.invalidateQueries({
          queryKey: [PROJECTS_QUERY_KEY],
        }),
      ]);

      navigate(`${editPath}/finished`);
    },
    [
      projectId,
      reactQueryClient,
      activeAccountId,
      setUnlinkedOnChainProjects,
      updateProject,
      metadata,
      navigate,
      editPath,
      _,
    ],
  );

  const handleTxDelivered = useCallback(
    async (_deliverTxResponse: DeliverTxResponse): Promise<void> => {
      setDeliverTxResponse(_deliverTxResponse);
      const projectOnChainId = getOnChainProjectId(_deliverTxResponse);

      if (projectId) {
        // If on chain project has been created with organization DAO as admin
        // we need to update the project admin to the intended project DAO address
        if (organizationDao?.address && projectAdminDaoAddress) {
          if (!wallet?.address || !signingCosmWasmClient) {
            throw new Error(
              _(
                msg`Missing wallet address or signing client to update project admin`,
              ),
            );
          }
          const { authorizationId } = getAuthorizationId({
            type: 'organization',
            currentUserRole: organizationRole,
            authorizationName: 'can_manage_projects',
          });
          if (!authorizationId) {
            throw new Error(
              _(msg`You do not have permission to update projects`),
            );
          }
          const updateProjectAdminActionMsg = updateProjectAdminAction({
            authorizationId,
            ...{
              projectId: projectOnChainId,
              admin: organizationDao.address,
              newAdmin: projectAdminDaoAddress,
            },
          });

          const txResult = await signAndBroadcast({
            msgs: [
              wrapRbamActions({
                walletAddress: wallet.address,
                rbamAddress: organizationDao.daoRbamAddress,
                actions: [updateProjectAdminActionMsg],
              }),
            ],
            feeGranter: organizationDao.address,
            fee: 'auto',
          });
          if (!txResult || typeof txResult === 'string') {
            throw new Error(
              _(
                msg`Failed to update project admin on-chain${
                  txResult ? `: ${txResult}` : ''
                }`,
              ),
            );
          }
        }

        // From here on, publishing again only links and publishes
        setUnlinkedOnChainProjects(projects => ({
          ...projects,
          [projectId]: projectOnChainId,
        }));
        await linkAndPublish(projectOnChainId);
      }
    },
    [
      projectId,
      wallet,
      organizationDao,
      projectAdminDaoAddress,
      organizationRole,
      linkAndPublish,
      setUnlinkedOnChainProjects,
      _,
      signingCosmWasmClient,
      setDeliverTxResponse,
      signAndBroadcast,
    ],
  );

  return { handleTxDelivered, linkAndPublish };
};
