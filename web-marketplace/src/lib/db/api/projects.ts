import type { QueryClient as ReactQueryClient } from '@tanstack/react-query';

import { apiUri } from 'lib/apiUri';
import { CSRF_ERROR } from 'lib/errors/apiErrors';
import { getCsrfTokenQuery } from 'lib/queries/react-query/registry-server/getCsrfTokenQuery/getCsrfTokenQuery';

// Right after the create transaction, the node regen-server queries can be a
// block behind the one the wallet used, and answer that the on-chain project
// doesn't exist yet.
const NOT_FOUND_RETRIES = 4;
const NOT_FOUND_RETRY_DELAY_MS = 2000;

/** regen-server refused the link: status and error word of its answer */
export class LinkProjectOnChainIdError extends Error {
  constructor(public status: number, public error?: string) {
    super(`linking the project failed (${status}${error ? ` ${error}` : ''})`);
    this.name = 'LinkProjectOnChainIdError';
  }
}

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
  const postLink = async (csrfToken: string | undefined) => {
    const response = await fetch(url, {
      method: 'POST',
      headers: new Headers({
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': csrfToken ?? '',
      }),
      credentials: 'include',
      body: JSON.stringify({ onChainId }),
    });
    if (response.ok) return;
    // Some answers aren't JSON, e.g. from the rate limit
    const body = await response.json().catch(() => undefined);
    throw new LinkProjectOnChainIdError(response.status, body?.error);
  };

  let csrfToken = await reactQueryClient.fetchQuery(getCsrfTokenQuery({}));
  let csrfRetried = false;
  let notFoundRetries = 0;
  for (;;) {
    try {
      await postLink(csrfToken);
      return;
    } catch (err) {
      if (!(err instanceof LinkProjectOnChainIdError)) throw err;
      if (!csrfRetried && err.status === 403 && err.error === CSRF_ERROR) {
        csrfRetried = true;
        csrfToken = await reactQueryClient.fetchQuery(
          getCsrfTokenQuery({ staleTime: 0 }),
        );
        continue;
      }
      if (err.status === 404 && notFoundRetries < NOT_FOUND_RETRIES) {
        notFoundRetries += 1;
        await new Promise(resolve => setTimeout(resolve, retryDelayMs));
        continue;
      }
      throw err;
    }
  }
}
