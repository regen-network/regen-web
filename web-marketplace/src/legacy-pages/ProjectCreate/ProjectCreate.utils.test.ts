import { describe, expect, it } from 'vitest';

import { isOnChainCreationStep } from './ProjectCreate.utils';

describe('isOnChainCreationStep', () => {
  const projectId = 'project-1';
  const at = (path: string) =>
    isOnChainCreationStep({ pathname: path, projectId });

  it('matches the creation steps that change on-chain fields', () => {
    for (const step of [
      'account',
      'choose-credit-class',
      'basic-info',
      'location',
      'roles',
      'metadata',
    ])
      expect(at(`/project-pages/${projectId}/${step}`)).toBe(true);
  });

  it('leaves the off-chain steps, review and finished pages open', () => {
    for (const step of ['description', 'media', 'review', 'finished'])
      expect(at(`/project-pages/${projectId}/${step}`)).toBe(false);
  });

  it('leaves the edit pages of a published project open', () => {
    expect(at(`/project-pages/${projectId}/edit/basic-info`)).toBe(false);
    expect(at(`/project-pages/${projectId}/edit/roles`)).toBe(false);
  });
});
