import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useLogin } from './useLogin';

const mocks = vi.hoisted(() => ({
  postData: vi.fn(),
}));

vi.mock('@lingui/react', () => ({
  useLingui: () => ({
    _: (descriptor: { message?: string; id?: string }) =>
      descriptor.message ?? descriptor.id,
  }),
}));
vi.mock('@tanstack/react-query', () => ({
  useQuery: () => ({ data: 'csrf-token' }),
  useQueryClient: () => ({ invalidateQueries: vi.fn() }),
}));
vi.mock('utils/fetch/postData', () => ({ postData: mocks.postData }));
vi.mock('lib/apiUri', () => ({ apiUri: 'http://api' }));
vi.mock('lib/errors/hooks/useRetryCsrfRequest', () => ({
  useRetryCsrfRequest: () => vi.fn(),
}));
vi.mock('../wallet.constants', () => ({
  LOGIN_RATE_LIMIT_ERROR: { id: 'rate-limit', message: 'rate limited' },
  LOGIN_NONCE_ERROR: { id: 'nonce', message: 'nonce failed' },
}));

const wallet = { address: 'regen1aaa', shortAddress: 'regen1aaa' };

const login = async (nonceResponse: Response) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(nonceResponse));
  const signArbitrary = vi.fn().mockResolvedValue(undefined);
  const setError = vi.fn();
  const { result } = renderHook(() => useLogin({ signArbitrary, setError }));
  await act(() => result.current({ wallet }));
  return { signArbitrary, setError };
};

describe('useLogin', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('does not ask Keplr to sign when the nonce is rate limited', async () => {
    const { signArbitrary, setError } = await login(
      new Response(JSON.stringify({ error: 'too_many_requests' }), {
        status: 429,
      }),
    );

    expect(signArbitrary).not.toHaveBeenCalled();
    expect(mocks.postData).not.toHaveBeenCalled();
    expect(setError).toHaveBeenCalledWith(new Error('rate limited'));
  });

  it('does not ask Keplr to sign when the nonce request fails', async () => {
    const { signArbitrary, setError } = await login(
      new Response('', { status: 500 }),
    );

    expect(signArbitrary).not.toHaveBeenCalled();
    expect(setError).toHaveBeenCalledWith(new Error('nonce failed'));
  });

  it('signs the nonce it receives', async () => {
    const { signArbitrary, setError } = await login(
      new Response(JSON.stringify({ nonce: 'abc' }), { status: 200 }),
    );

    expect(signArbitrary).toHaveBeenCalledWith(
      expect.objectContaining({ wallet, nonce: 'abc' }),
    );
    expect(setError).not.toHaveBeenCalled();
  });
});
