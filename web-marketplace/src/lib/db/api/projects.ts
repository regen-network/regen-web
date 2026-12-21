import type { QueryClient as ReactQueryClient } from '@tanstack/react-query';
import axios from 'axios';

import { apiUri } from 'lib/apiUri';
import { CSRF_ERROR } from 'lib/errors/apiErrors';
import { getCsrfTokenQuery } from 'lib/queries/react-query/registry-server/getCsrfTokenQuery/getCsrfTokenQuery';

// Right after the create transaction, the node regen-server queries can be a
// block behind the one the wallet used, and answer that the on-chain project
// doesn't exist yet.
const NOT_FOUND_RETRIES = 4;
const NOT_FOUND_RETRY_DELAY_MS = 2000;

type LinkProjectOnChainIdParams = {
  projectId: string;
  onChainId: string;
  reactQueryClient: ReactQueryClient;
  retryDelayMs?: number;
};

/**
 * Links an off-chain project to its on-chain project. Only regen-server can
 * set a project's onChainId: it checks that the logged-in user can edit the
 * off-chain project and is the on-chain project's admin (their wallet or one
 * of their DAOs).
 */
export async function linkProjectOnChainId({
  projectId,
  onChainId,
  reactQueryClient,
  retryDelayMs = NOT_FOUND_RETRY_DELAY_MS,
}: LinkProjectOnChainIdParams): Promise<void> {
  const url = `${apiUri}/marketplace/v1/projects/${encodeURIComponent(
    projectId,
  )}/on-chain-id`;
  const postLink = (csrfToken: string | undefined) =>
    axios.post(
      url,
      { onChainId },
      { withCredentials: true, headers: { 'X-CSRF-TOKEN': csrfToken } },
    );

  let csrfToken = await reactQueryClient.fetchQuery(getCsrfTokenQuery({}));
  let csrfRetried = false;
  let notFoundRetries = 0;
  for (;;) {
    try {
      await postLink(csrfToken);
      return;
    } catch (err) {
      if (!axios.isAxiosError(err)) throw err;
      const status = err.response?.status;
      if (
        !csrfRetried &&
        status === 403 &&
        err.response?.data?.error === CSRF_ERROR
      ) {
        csrfRetried = true;
        csrfToken = await reactQueryClient.fetchQuery(
          getCsrfTokenQuery({ staleTime: 0 }),
        );
        continue;
      }
      if (status === 404 && notFoundRetries < NOT_FOUND_RETRIES) {
        notFoundRetries += 1;
        await new Promise(resolve => setTimeout(resolve, retryDelayMs));
        continue;
      }
      throw err;
    }
  }
}
