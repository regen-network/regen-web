import { QueryClient } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { apiUri } from 'lib/apiUri';
import { CSRF_ERROR } from 'lib/errors/apiErrors';
import { GET_CSRF_QUERY_KEY } from 'lib/queries/react-query/registry-server/getCsrfTokenQuery/getCsrfTokenQuery.constants';

import { linkProjectOnChainId, LinkProjectOnChainIdError } from './projects';

// A JSON answer, or a text one (like the rate limit's) without a body
const answer = (status: number, body?: unknown) =>
  new Response(
    body === undefined ? 'Too many requests' : JSON.stringify(body),
    { status },
  );

describe('linkProjectOnChainId', () => {
  const projectId = '7c2ba0c2-6c6a-4d0e-9a4e-1c3c2a3b5d6e';
  const onChainId = 'C01-001';
  const url = `${apiUri}/marketplace/v1/projects/${projectId}/on-chain-id`;
  const queryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  });
  const link = () =>
    linkProjectOnChainId({
      projectId,
      onChainId,
      reactQueryClient: queryClient,
      retryDelayMs: 0,
    });

  // Answers the link requests in order, the last answer again once the list
  // is used up. Any other request is the CSRF token query.
  const stubFetch = (...linkAnswers: Response[]) => {
    const linkCalls: RequestInit[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        if (String(input) !== url) {
          return new Response(JSON.stringify({ token: 'fresh-token' }));
        }
        linkCalls.push(init ?? {});
        const next =
          linkAnswers.length > 1 ? linkAnswers.shift() : linkAnswers[0];
        return next!.clone();
      }),
    );
    return linkCalls;
  };
  const csrfToken = (init: RequestInit) =>
    new Headers(init.headers).get('X-CSRF-TOKEN');

  afterEach(() => {
    queryClient.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('sends the on-chain ID with the session cookie and the CSRF token', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'cached-token');
    const calls = stubFetch(answer(200, { id: projectId, onChainId }));

    await expect(link()).resolves.toBeUndefined();

    expect(calls).toHaveLength(1);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].credentials).toBe('include');
    expect(JSON.parse(calls[0].body as string)).toEqual({ onChainId });
    expect(csrfToken(calls[0])).toBe('cached-token');
  });

  it('refreshes a rejected CSRF token and retries once', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'stale-token');
    const calls = stubFetch(
      answer(403, { error: CSRF_ERROR }),
      answer(200, { id: projectId, onChainId }),
    );

    await expect(link()).resolves.toBeUndefined();

    expect(calls).toHaveLength(2);
    expect(csrfToken(calls[1])).toBe('fresh-token');
  });

  it('retries while the server does not see the on-chain project yet', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const calls = stubFetch(
      answer(404, { error: 'not_found' }),
      answer(404, { error: 'not_found' }),
      answer(200, { id: projectId, onChainId }),
    );

    await expect(link()).resolves.toBeUndefined();
    expect(calls).toHaveLength(3);
  });

  it('gives up after a few attempts when the on-chain project is not found', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const calls = stubFetch(answer(404, { error: 'not_found' }));

    await expect(link()).rejects.toMatchObject({
      status: 404,
      error: 'not_found',
    });
    expect(calls).toHaveLength(5);
  });

  it.each([
    [403, 'forbidden'],
    [409, 'conflict'],
    [500, 'server_error'],
  ])('fails at once when the server answers %s', async (status, error) => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const calls = stubFetch(answer(status, { error }));

    const result = link();
    await expect(result).rejects.toBeInstanceOf(LinkProjectOnChainIdError);
    await expect(result).rejects.toMatchObject({ status, error });
    expect(calls).toHaveLength(1);
  });

  it('fails at once on an answer that is not JSON', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const calls = stubFetch(answer(429));

    await expect(link()).rejects.toMatchObject({
      status: 429,
      error: undefined,
    });
    expect(calls).toHaveLength(1);
  });
});
