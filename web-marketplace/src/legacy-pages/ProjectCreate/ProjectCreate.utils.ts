import {
  PROJECT_CREATION_STEPS,
  PROJECT_STEPS_COUNT,
} from './ProjectCreate.constants';

type GetProjectCreationPercentageParams = {
  currentStep: string;
};

export const getProjectCreationPercentage = ({
  currentStep,
}: GetProjectCreationPercentageParams) => {
  const currentIndex = PROJECT_CREATION_STEPS.findIndex(
    step => step === currentStep,
  );
  const percentage = ((currentIndex + 1) / PROJECT_STEPS_COUNT) * 100;

  return percentage;
};

// Creation steps whose fields are stored on chain, or that choose the
// on-chain project's admin or credit class
const ON_CHAIN_STEPS = [
  'account',
  'choose-credit-class',
  'basic-info',
  'location',
  'roles',
  'metadata',
];

/** Whether the path is one of those creation steps (not the edit pages) */
export const isOnChainCreationStep = ({
  pathname,
  projectId,
}: {
  pathname: string;
  projectId?: string;
}): boolean =>
  !!projectId &&
  ON_CHAIN_STEPS.some(step => pathname.endsWith(`/${projectId}/${step}`));
