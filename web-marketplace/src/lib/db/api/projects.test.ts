import { QueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { apiUri } from 'lib/apiUri';
import { CSRF_ERROR } from 'lib/errors/apiErrors';
import { GET_CSRF_QUERY_KEY } from 'lib/queries/react-query/registry-server/getCsrfTokenQuery/getCsrfTokenQuery.constants';

import { linkProjectOnChainId } from './projects';

const axiosError = (status: number, error: string) => ({
  isAxiosError: true,
  response: { status, data: { error } },
});

describe('linkProjectOnChainId', () => {
  const projectId = '7c2ba0c2-6c6a-4d0e-9a4e-1c3c2a3b5d6e';
  const onChainId = 'C01-001';
  const url = `${apiUri}/marketplace/v1/projects/${projectId}/on-chain-id`;
  const requestConfig = (token: string) => ({
    withCredentials: true,
    headers: { 'X-CSRF-TOKEN': token },
  });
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

  afterEach(() => {
    queryClient.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('sends the on-chain ID with the session cookie and the CSRF token', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'cached-token');
    const post = vi.spyOn(axios, 'post').mockResolvedValue({ data: {} });

    await expect(link()).resolves.toBeUndefined();

    expect(post).toHaveBeenCalledTimes(1);
    expect(post).toHaveBeenCalledWith(
      url,
      { onChainId },
      requestConfig('cached-token'),
    );
  });

  it('refreshes a rejected CSRF token and retries once', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'stale-token');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: async () => ({ token: 'fresh-token' }),
      }),
    );
    const post = vi
      .spyOn(axios, 'post')
      .mockRejectedValueOnce(axiosError(403, CSRF_ERROR))
      .mockResolvedValueOnce({ data: {} });

    await expect(link()).resolves.toBeUndefined();

    expect(post).toHaveBeenNthCalledWith(
      2,
      url,
      { onChainId },
      requestConfig('fresh-token'),
    );
  });

  it('retries while the server does not see the on-chain project yet', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const post = vi
      .spyOn(axios, 'post')
      .mockRejectedValueOnce(axiosError(404, 'not_found'))
      .mockRejectedValueOnce(axiosError(404, 'not_found'))
      .mockResolvedValueOnce({ data: {} });

    await expect(link()).resolves.toBeUndefined();
    expect(post).toHaveBeenCalledTimes(3);
  });

  it('gives up after a few attempts when the on-chain project is not found', async () => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const post = vi
      .spyOn(axios, 'post')
      .mockRejectedValue(axiosError(404, 'not_found'));

    await expect(link()).rejects.toMatchObject({
      response: { status: 404 },
    });
    expect(post).toHaveBeenCalledTimes(5);
  });

  it.each([
    [403, 'forbidden'],
    [409, 'conflict'],
    [500, 'server_error'],
  ])('fails at once when the server answers %s', async (status, error) => {
    queryClient.setQueryData([GET_CSRF_QUERY_KEY], 'token');
    const post = vi
      .spyOn(axios, 'post')
      .mockRejectedValue(axiosError(status, error));

    await expect(link()).rejects.toMatchObject({ response: { status } });
    expect(post).toHaveBeenCalledTimes(1);
  });
});
