import {
  MutableRefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Navigate,
  Outlet,
  useLocation,
  useOutletContext,
  useParams,
} from 'react-router-dom';
import { useApolloClient } from '@apollo/client';
import { DeliverTxResponse } from '@cosmjs/stargate';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useQuery } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';
import { DRAFT_ID } from 'legacy-pages/Dashboard/MyProjects/MyProjects.constants';
import { useRouter } from 'next/navigation';

import CloseIcon from 'web-components/src/components/icons/CloseIcon';

import { selectedLanguageAtom } from 'lib/atoms/languageSwitcher.atoms';
import { useAuth } from 'lib/auth/auth';
import { getProjectByIdQuery } from 'lib/queries/react-query/registry-server/graphql/getProjectByIdQuery/getProjectByIdQuery';

import { FormRef } from 'components/molecules/Form/Form';
import { useDaoOrganizations } from 'hooks/useDaoOrganizations';
import { useProjectOrgDao } from 'hooks/useProjectOrgDao';

import {
  projectsDraftState,
  ProjectsDraftStatus,
  unlinkedOnChainProjectsAtom,
} from './ProjectCreate.store';
import { isOnChainCreationStep } from './ProjectCreate.utils';

type ContextType = {
  deliverTxResponse?: DeliverTxResponse;
  setDeliverTxResponse: (deliverTxResponse?: DeliverTxResponse) => void;
  creditClassId?: string;
  setCreditClassId: (creditClassId?: string) => void;
  creditClassOnChainId?: string;
  setCreditClassOnChainId: (creditClassId?: string) => void;
  formRef?: FormRef;
  shouldNavigateRef?: MutableRefObject<boolean>;
  isDraftRef?: MutableRefObject<boolean>;
  hasModalBeenViewed?: boolean;
  setHasModalBeenViewed: (state: boolean) => void;
  projectCreatorAddress?: string;
  setProjectCreatorAddress: (address?: string) => void;
  isOrganizationAccount: boolean;
  setIsOrganizationAccount: (isOrg: boolean) => void;
};

const defaultProjectCreateContext: ContextType = {
  deliverTxResponse: undefined,
  setDeliverTxResponse: () => void 0,
  creditClassId: undefined,
  setCreditClassId: () => void 0,
  creditClassOnChainId: undefined,
  setCreditClassOnChainId: () => void 0,
  formRef: undefined,
  shouldNavigateRef: undefined,
  isDraftRef: undefined,
  hasModalBeenViewed: false,
  setHasModalBeenViewed: () => {},
  projectCreatorAddress: undefined,
  setProjectCreatorAddress: () => void 0,
  isOrganizationAccount: false,
  setIsOrganizationAccount: () => void 0,
};

/** Returns true only for same-origin relative paths, blocking open-redirect attacks. */
const isSafeRelativePath = (path: string): boolean => {
  try {
    const resolved = new URL(path, window.location.origin);
    return resolved.origin === window.location.origin;
  } catch {
    return false;
  }
};

export const ProjectCreate = (): JSX.Element => {
  const { _ } = useLingui();
  const router = useRouter();
  const location = useLocation();
  const daoOrganizations = useDaoOrganizations();

  // TODO: possibly replace these with `useMsgClient` and pass downstream
  const [deliverTxResponse, setDeliverTxResponse] =
    useState<DeliverTxResponse>();
  const [projectsState] = useAtom<ProjectsDraftStatus>(projectsDraftState);
  const { projectId } = useParams();
  const [creditClassId, setCreditClassId] = useState<string>('');
  const [creditClassOnChainId, setCreditClassOnChainId] = useState<string>('');

  const [projectCreatorAddress, setProjectCreatorAddress] = useState<
    string | undefined
  >();

  const [isOrganizationAccount, setIsOrganizationAccount] = useState(false);
  const [pendingClose, setPendingClose] = useState(false);

  const { loading: isOrgDaoLoading } = useAuth();

  const [hasModalBeenViewed, setHasModalBeenViewed] = useState(
    projectsState?.find(project => project.id === projectId)?.draft,
  );
  const formRef = useRef();
  const shouldNavigateRef = useRef(true);
  const isDraftRef = useRef(false);
  const originPathRef = useRef<string | null>(null);

  // Capture the entry path only once, when the layout first mounts.
  // Child subroute navigations will change `location` but we only want the original.
  // We check both React Router state (set by navigate() callers) and a `?from` query
  // param (set by Next.js router.push() callers that can't pass router state).
  useEffect(() => {
    if (originPathRef.current === null) {
      const fromState =
        (location.state as { from?: string } | null)?.from ?? null;
      const fromParam = new URLSearchParams(location.search).get('from');
      const safeFromParam =
        fromParam && isSafeRelativePath(fromParam) ? fromParam : null;
      originPathRef.current = fromState ?? safeFromParam;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const graphqlClient = useApolloClient();
  const [selectedLanguage] = useAtom(selectedLanguageAtom);
  const { data: projectByOffChainIdRes } = useQuery(
    getProjectByIdQuery({
      client: graphqlClient,
      enabled: !!projectId && projectId !== DRAFT_ID,
      id: projectId,
      languageCode: selectedLanguage,
    }),
  );
  const offChainProject = projectByOffChainIdRes?.data?.projectById;
  // Once the on-chain project exists, publishing again sends no transaction,
  // so the steps that change on-chain fields lead back to the review page.
  const unlinkedOnChainProjects = useAtomValue(unlinkedOnChainProjectsAtom);
  const hasOnChainProject =
    !!offChainProject?.onChainId ||
    (!!projectId &&
      projectId !== DRAFT_ID &&
      !!unlinkedOnChainProjects[projectId]);
  const isOnChainStep = isOnChainCreationStep({
    pathname: location.pathname,
    projectId,
  });
  const projectOrgDao = useProjectOrgDao({
    projectOrgId:
      offChainProject?.organizationProjectByProjectId?.organizationId,
  });

  const navigateOnClose = useCallback(() => {
    if (originPathRef.current) {
      router.replace(originPathRef.current);
      return;
    }
    if (projectId === DRAFT_ID) {
      router.replace('/');
      return;
    }
    const projectPath = `projects/${projectId}/manage`;
    if (isOrganizationAccount || projectOrgDao) {
      if (projectOrgDao?.address) {
        router.replace(
          `/dashboard/organization/${projectOrgDao.address}/${projectPath}`,
        );
      } else {
        router.replace('/dashboard');
      }
    } else {
      router.replace(`/dashboard/${projectPath}`);
    }
  }, [router, projectId, isOrganizationAccount, projectOrgDao]);

  // Once DAO data finishes loading, complete any deferred close navigation.
  useEffect(() => {
    if (pendingClose && !isOrgDaoLoading) {
      setPendingClose(false);
      navigateOnClose();
    }
  }, [pendingClose, isOrgDaoLoading, navigateOnClose]);

  const handleRequestClose = useCallback(() => {
    // If the user is closing while DAO membership data is still in-flight, defer
    // navigation until loading settles — otherwise isOrganizationAccount=true with
    // an unresolved projectOrgDao would silently land them on the wrong dashboard.
    if (isOrganizationAccount && !projectOrgDao && isOrgDaoLoading) {
      setPendingClose(true);
      return;
    }
    navigateOnClose();
  }, [isOrganizationAccount, projectOrgDao, isOrgDaoLoading, navigateOnClose]);

  return (
    <>
      <div className="bg-bc-neutral-100 min-h-[100vh] relative">
        <button
          type="button"
          aria-label={_(msg`Close project creation`)}
          onClick={handleRequestClose}
          className="absolute top-0 right-0 mt-10 mr-10 z-50 p-8 rounded-full border-none bg-transparent hover:bg-bc-neutral-200 transition-colors cursor-pointer"
        >
          <CloseIcon className="w-24 h-24 text-bc-neutral-600" />
        </button>
        {hasOnChainProject && isOnChainStep ? (
          <Navigate to={`/project-pages/${projectId}/review`} replace />
        ) : (
          <Outlet
            context={{
              deliverTxResponse,
              setDeliverTxResponse,
              creditClassId,
              setCreditClassId,
              creditClassOnChainId,
              setCreditClassOnChainId,
              formRef,
              shouldNavigateRef,
              isDraftRef,
              hasModalBeenViewed,
              setHasModalBeenViewed,
              projectCreatorAddress,
              setProjectCreatorAddress,
              isOrganizationAccount,
              setIsOrganizationAccount,
            }}
          />
        )}
      </div>
    </>
  );
};

export const useCreateProjectContext = (): ContextType => {
  const context =
    useOutletContext<ContextType>() ?? defaultProjectCreateContext;

  return context;
};
