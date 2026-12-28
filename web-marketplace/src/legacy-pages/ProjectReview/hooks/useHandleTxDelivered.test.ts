import { DeliverTxResponse } from '@cosmjs/stargate';
import { renderHook } from '@testing-library/react';
import { getDefaultStore } from 'jotai';
import { unlinkedOnChainProjectsAtom } from 'legacy-pages/ProjectCreate/ProjectCreate.store';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PROJECTS_QUERY_KEY } from 'lib/queries/react-query/ecocredit/getProjectsQuery/getProjectsQuery.constants';
import { getAccountProjectsByIdQueryKey } from 'lib/queries/react-query/registry-server/graphql/getAccountProjectsByIdQuery/getAccountProjectsByIdQuery.utils';

import { useHandleTxDelivered } from './useHandleTxDelivered';

const PROJECT_ID = 'project-1';
const ON_CHAIN_ID = 'C01-002';

// The on-chain project remembered after a failed link
const savedOnChainProject = () =>
  getDefaultStore().get(unlinkedOnChainProjectsAtom)[PROJECT_ID];

const mocks = vi.hoisted(() => ({
  updateProject: vi.fn(),
  linkProjectOnChainId: vi.fn(),
  navigate: vi.fn(),
  invalidateQueries: vi.fn(),
}));

vi.mock('react-router-dom', () => ({
  useParams: () => ({ projectId: 'project-1' }),
  useNavigate: () => mocks.navigate,
}));
vi.mock('@lingui/react', () => ({
  useLingui: () => ({
    _: (descriptor: { message?: string; id?: string }) =>
      descriptor.message ?? descriptor.id,
  }),
}));
vi.mock('@tanstack/react-query', async importOriginal => ({
  ...(await importOriginal<object>()),
  useQueryClient: () => ({ invalidateQueries: mocks.invalidateQueries }),
}));
vi.mock('generated/graphql', () => ({
  useUpdateProjectByIdMutation: () => [mocks.updateProject],
}));
vi.mock('ledger', () => ({ useLedger: () => ({}) }));
vi.mock('lib/auth/auth', () => ({
  useAuth: () => ({ activeAccountId: 'account-1' }),
}));
vi.mock('lib/wallet/wallet', () => ({ useWallet: () => ({}) }));
vi.mock('hooks', () => ({ useMsgClient: () => ({}) }));
vi.mock('hooks/useProjectOrgDao', () => ({ useProjectOrgDao: vi.fn() }));
vi.mock('utils/rbam.utils', () => ({}));
vi.mock('lib/rdf', () => ({
  getUnanchoredProjectMetadata: (metadata: object) => metadata,
}));
vi.mock('lib/db/api/projects', () => ({
  linkProjectOnChainId: mocks.linkProjectOnChainId,
}));
vi.mock('../ProjectReview.util', () => ({
  getOnChainProjectId: () => 'C01-002',
}));

const renderHandlers = () =>
  renderHook(() =>
    useHandleTxDelivered({
      setDeliverTxResponse: vi.fn(),
      editPath: `/project-pages/${PROJECT_ID}`,
      metadata: {} as never,
    }),
  ).result.current;

describe('useHandleTxDelivered', () => {
  beforeEach(() => {
    localStorage.clear();
    getDefaultStore().set(unlinkedOnChainProjectsAtom, {});
    vi.clearAllMocks();
    mocks.updateProject.mockResolvedValue({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('links and publishes the project once it is created on chain', async () => {
    mocks.linkProjectOnChainId.mockResolvedValue(undefined);

    await renderHandlers().handleTxDelivered({} as DeliverTxResponse);

    expect(mocks.linkProjectOnChainId).toHaveBeenCalledWith(
      expect.objectContaining({
        projectId: PROJECT_ID,
        onChainId: ON_CHAIN_ID,
      }),
    );
    expect(mocks.updateProject).toHaveBeenCalledWith({
      variables: {
        input: {
          id: PROJECT_ID,
          projectPatch: { published: true, metadata: {} },
        },
      },
    });
    expect(mocks.navigate).toHaveBeenCalledWith(
      `/project-pages/${PROJECT_ID}/finished`,
    );
    expect(savedOnChainProject()).toBeUndefined();
  });

  it('remembers the on-chain project when the link fails, so publishing again only links and publishes', async () => {
    mocks.linkProjectOnChainId.mockRejectedValueOnce(new Error('offline'));

    await expect(
      renderHandlers().handleTxDelivered({} as DeliverTxResponse),
    ).rejects.toThrow(/was created on chain, but it could not be linked/);
    expect(mocks.updateProject).not.toHaveBeenCalled();
    expect(savedOnChainProject()).toBe(ON_CHAIN_ID);
    // Kept in localStorage, so it survives a reload
    expect(
      JSON.parse(localStorage.getItem('unlinkedOnChainProjects') ?? '{}'),
    ).toEqual({ [PROJECT_ID]: ON_CHAIN_ID });

    mocks.linkProjectOnChainId.mockResolvedValue(undefined);
    await renderHandlers().linkAndPublish(ON_CHAIN_ID);

    expect(mocks.updateProject).toHaveBeenCalledTimes(1);
    expect(mocks.navigate).toHaveBeenCalledTimes(1);
    expect(savedOnChainProject()).toBeUndefined();
    // The dashboard and project lists show the published project
    expect(mocks.invalidateQueries).toHaveBeenCalledWith({
      queryKey: getAccountProjectsByIdQueryKey({ id: 'account-1' }),
    });
    expect(mocks.invalidateQueries).toHaveBeenCalledWith({
      queryKey: [PROJECTS_QUERY_KEY],
    });
  });

  it('keeps the on-chain project when publishing fails after the link', async () => {
    mocks.linkProjectOnChainId.mockResolvedValue(undefined);
    mocks.updateProject.mockRejectedValueOnce(new Error('offline'));

    await expect(
      renderHandlers().handleTxDelivered({} as DeliverTxResponse),
    ).rejects.toThrow('offline');
    expect(savedOnChainProject()).toBe(ON_CHAIN_ID);
  });
});
