import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getUnlinkedProjectPage } from 'lib/db/api/pendingProjectLinks';
import { LinkProjectOnChainIdError } from 'lib/db/api/projects';

import { useCreateOrUpdateProject } from './UseCreateOrUpdateProject';

const ACCOUNT_ID = 'account-1';
const ON_CHAIN_ID = 'C01-001';

const mocks = vi.hoisted(() => ({
  createProject: vi.fn(),
  updateProject: vi.fn(),
  linkProjectOnChainId: vi.fn(),
  setErrorBannerText: vi.fn(),
  invalidateQueries: vi.fn(),
}));

vi.mock('@apollo/client', async importOriginal => ({
  ...(await importOriginal<object>()),
  useApolloClient: () => ({}),
}));
vi.mock('@lingui/react', () => ({
  useLingui: () => ({
    _: (descriptor: { message?: string; id?: string }) =>
      descriptor.message ?? descriptor.id,
  }),
}));
vi.mock('@tanstack/react-query', async importOriginal => ({
  ...(await importOriginal<object>()),
  useQuery: () => ({ data: undefined }),
  useQueryClient: () => ({ invalidateQueries: mocks.invalidateQueries }),
}));
vi.mock('jotai', async importOriginal => ({
  ...(await importOriginal<object>()),
  useSetAtom: () => mocks.setErrorBannerText,
}));
vi.mock('legacy-pages/ProjectEdit', () => ({
  useProjectEditContext: () => ({
    isEdit: true,
    onChainProject: { id: 'C01-001', classId: 'C01' },
  }),
}));
vi.mock('generated/graphql', () => ({
  useCreateProjectMutation: () => [mocks.createProject],
  useUpdateProjectByIdMutation: () => [mocks.updateProject],
}));
vi.mock('lib/auth/auth', () => ({
  useAuth: () => ({ activeAccountId: 'account-1' }),
}));
vi.mock('lib/rdf', () => ({
  getUnanchoredProjectBaseMetadata: (metadata: object) => metadata,
}));
vi.mock(
  'lib/queries/react-query/registry-server/graphql/getCreditClassByOnChainIdQuery/getCreditClassByOnChainIdQuery',
  () => ({ getCreditClassByOnChainIdQuery: () => ({}) }),
);
vi.mock('lib/db/api/projects', async importOriginal => ({
  ...(await importOriginal<object>()),
  linkProjectOnChainId: mocks.linkProjectOnChainId,
}));

// A page for an on-chain project created outside the marketplace (e.g. CLI)
const savePage = () =>
  renderHook(() =>
    useCreateOrUpdateProject(),
  ).result.current.createOrUpdateProject({
    projectPatch: { slug: 'my-project' },
  });

describe('useCreateOrUpdateProject, for an on-chain project without a page', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    mocks.createProject.mockResolvedValue({
      data: { createProject: { project: { id: 'project-1' } } },
    });
    mocks.updateProject.mockResolvedValue({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('creates the page and links it', async () => {
    mocks.linkProjectOnChainId.mockResolvedValue(undefined);

    await expect(savePage()).resolves.toBe('project-1');

    expect(mocks.createProject).toHaveBeenCalledTimes(1);
    expect(mocks.linkProjectOnChainId).toHaveBeenCalledWith(
      expect.objectContaining({
        projectId: 'project-1',
        onChainId: ON_CHAIN_ID,
      }),
    );
    expect(getUnlinkedProjectPage(ACCOUNT_ID, ON_CHAIN_ID)).toBeUndefined();
  });

  it('saves and links the page it already created when the link failed before', async () => {
    mocks.linkProjectOnChainId.mockRejectedValueOnce(
      new LinkProjectOnChainIdError(500, 'server_error'),
    );
    await expect(savePage()).rejects.toThrow(/could not be linked/);
    expect(mocks.setErrorBannerText).toHaveBeenCalled();
    expect(getUnlinkedProjectPage(ACCOUNT_ID, ON_CHAIN_ID)).toBe('project-1');

    mocks.linkProjectOnChainId.mockResolvedValue(undefined);
    await expect(savePage()).resolves.toBe('project-1');

    expect(mocks.createProject).toHaveBeenCalledTimes(1);
    expect(mocks.updateProject).toHaveBeenCalledWith({
      variables: {
        input: { id: 'project-1', projectPatch: { slug: 'my-project' } },
      },
    });
    expect(mocks.linkProjectOnChainId).toHaveBeenCalledTimes(2);
    expect(getUnlinkedProjectPage(ACCOUNT_ID, ON_CHAIN_ID)).toBeUndefined();
  });

  it('tells a user who is not the on-chain admin', async () => {
    mocks.linkProjectOnChainId.mockRejectedValue(
      new LinkProjectOnChainIdError(403, 'forbidden'),
    );
    await expect(savePage()).rejects.toThrow(/Only the admin of project/);
  });

  it('starts over when the page it created can no longer be saved', async () => {
    mocks.linkProjectOnChainId.mockRejectedValueOnce(
      new LinkProjectOnChainIdError(500, 'server_error'),
    );
    await expect(savePage()).rejects.toThrow();
    mocks.updateProject.mockRejectedValueOnce(
      new Error('No values were updated'),
    );
    await expect(savePage()).rejects.toThrow('No values were updated');
    expect(getUnlinkedProjectPage(ACCOUNT_ID, ON_CHAIN_ID)).toBeUndefined();

    mocks.linkProjectOnChainId.mockResolvedValue(undefined);
    await expect(savePage()).resolves.toBe('project-1');
    expect(mocks.createProject).toHaveBeenCalledTimes(2);
  });
});
