import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

type ProjectsCurrentStep = {
  [id: string]: string;
};
type ProjectDraftStatus = {
  id: string;
  draft: boolean | undefined;
};
export type ProjectsDraftStatus = ProjectDraftStatus[] | [];

export const projectsCurrentStepAtom = atomWithStorage(
  'projectsCurrentStep',
  {} as ProjectsCurrentStep,
);

export const projectsDraftState = atom<ProjectsDraftStatus>([]);

/*
 * Remembered in this browser when linking a project page to its on-chain
 * project fails, so trying again finishes the link instead of creating another
 * page or on-chain project. Entries are removed once the link succeeds.
 * getOnInit: read on the first render, so a click right after a reload sees it.
 */

// Project page ID → the on-chain project that publishing it created
export const unlinkedOnChainProjectsAtom = atomWithStorage<
  Record<string, string>
>('unlinkedOnChainProjects', {}, undefined, { getOnInit: true });

// unlinkedProjectPageKey → the page this account created for an on-chain
// project made outside the marketplace (e.g. CLI)
export const unlinkedProjectPagesAtom = atomWithStorage<Record<string, string>>(
  'unlinkedProjectPages',
  {},
  undefined,
  { getOnInit: true },
);
export const unlinkedProjectPageKey = (accountId: string, onChainId: string) =>
  `${accountId}:${onChainId}`;
