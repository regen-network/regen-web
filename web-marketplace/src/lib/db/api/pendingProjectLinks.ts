/**
 * Remembers what was already created when linking a project page to its
 * on-chain project fails, so trying again finishes the link instead of
 * creating another project page or on-chain project. Kept in localStorage so
 * it survives a page reload, and removed once the link succeeds.
 */
const STORAGE_KEY = 'regen:pendingProjectLinks';

type PendingLinks = Record<string, string>;

function read(): PendingLinks {
  if (typeof window === 'undefined') return {};
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}

function write(links: PendingLinks) {
  if (typeof window === 'undefined') return;
  try {
    if (Object.keys(links).length === 0) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  } catch {
    // Storage full or disabled: a retry then starts over, as before
  }
}

function set(key: string, value: string) {
  write({ ...read(), [key]: value });
}

function remove(key: string) {
  const { [key]: _removed, ...rest } = read();
  write(rest);
}

// A project page created for an existing on-chain project (e.g. one created
// with the CLI), by this account, but not linked yet.
const pageKey = (accountId: string, onChainId: string) =>
  `page:${accountId}:${onChainId}`;

export const getUnlinkedProjectPage = (accountId: string, onChainId: string) =>
  read()[pageKey(accountId, onChainId)];
export const setUnlinkedProjectPage = (
  accountId: string,
  onChainId: string,
  projectId: string,
) => set(pageKey(accountId, onChainId), projectId);
export const clearUnlinkedProjectPage = (
  accountId: string,
  onChainId: string,
) => remove(pageKey(accountId, onChainId));

// An on-chain project created for a project page, not linked to it yet.
const chainKey = (projectId: string) => `chain:${projectId}`;

export const getUnlinkedOnChainProject = (projectId: string) =>
  read()[chainKey(projectId)];
export const setUnlinkedOnChainProject = (
  projectId: string,
  onChainId: string,
) => set(chainKey(projectId), onChainId);
export const clearUnlinkedOnChainProject = (projectId: string) =>
  remove(chainKey(projectId));
