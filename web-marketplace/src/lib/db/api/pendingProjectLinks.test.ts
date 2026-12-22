import { afterEach, describe, expect, it } from 'vitest';

import {
  clearUnlinkedOnChainProject,
  clearUnlinkedProjectPage,
  getUnlinkedOnChainProject,
  getUnlinkedProjectPage,
  setUnlinkedOnChainProject,
  setUnlinkedProjectPage,
} from './pendingProjectLinks';

const STORAGE_KEY = 'regen:pendingProjectLinks';

describe('pendingProjectLinks', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('remembers an unlinked page per account and on-chain project', () => {
    setUnlinkedProjectPage('account-1', 'C01-001', 'project-1');
    expect(getUnlinkedProjectPage('account-1', 'C01-001')).toBe('project-1');
    expect(getUnlinkedProjectPage('account-2', 'C01-001')).toBeUndefined();
    expect(getUnlinkedProjectPage('account-1', 'C01-002')).toBeUndefined();

    clearUnlinkedProjectPage('account-1', 'C01-001');
    expect(getUnlinkedProjectPage('account-1', 'C01-001')).toBeUndefined();
  });

  it('remembers an unlinked on-chain project per page', () => {
    setUnlinkedOnChainProject('project-1', 'C01-002');
    setUnlinkedOnChainProject('project-2', 'C01-003');
    expect(getUnlinkedOnChainProject('project-1')).toBe('C01-002');

    clearUnlinkedOnChainProject('project-1');
    expect(getUnlinkedOnChainProject('project-1')).toBeUndefined();
    expect(getUnlinkedOnChainProject('project-2')).toBe('C01-003');
  });

  it('removes its storage entry once nothing is pending', () => {
    setUnlinkedOnChainProject('project-1', 'C01-002');
    clearUnlinkedOnChainProject('project-1');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('ignores unreadable storage', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(getUnlinkedOnChainProject('project-1')).toBeUndefined();
    setUnlinkedOnChainProject('project-1', 'C01-002');
    expect(getUnlinkedOnChainProject('project-1')).toBe('C01-002');
  });
});
