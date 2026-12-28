import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Wallet } from '../wallet';
import { WalletConfig, WalletType } from '../walletsConfig/walletsConfig.types';
import { useOnAccountChange } from './useOnAccountChange';

const ADDR_A = 'regen1aaa';
const ADDR_B = 'regen1bbb';

const mocks = vi.hoisted(() => ({
  getWallet: vi.fn(),
  // Marketplace account id of each address
  accountIds: {} as Record<string, string | undefined>,
  modal: { open: false, prevAddr: '' as string | undefined },
}));

vi.mock('@apollo/client', () => ({ useApolloClient: () => ({}) }));
vi.mock('jotai', () => ({
  useAtom: () => ['en'],
  useSetAtom:
    () => (update: (atom: { open?: boolean; prevAddr?: string }) => void) =>
      update(mocks.modal),
}));
vi.mock('lib/atoms/languageSwitcher.atoms', () => ({
  selectedLanguageAtom: {},
}));
vi.mock('lib/atoms/modals.atoms', () => ({ accountSwitchModalAtom: {} }));
vi.mock(
  'lib/queries/react-query/registry-server/getCsrfTokenQuery/getCsrfTokenQuery',
  () => ({ getCsrfTokenQuery: () => ({ kind: 'csrf' }) }),
);
vi.mock(
  'lib/queries/react-query/registry-server/graphql/getAccountByAddrQuery/getAccountByAddrQuery',
  () => ({
    getAccountByAddrQuery: ({ addr }: { addr: string }) => ({
      kind: 'accountByAddr',
      addr,
    }),
  }),
);
vi.mock('@tanstack/react-query', () => ({
  useQuery: (query: { kind: string; addr?: string }) =>
    query.kind === 'csrf'
      ? { data: 'csrf-token' }
      : {
          data: query.addr
            ? { accountByAddr: { id: mocks.accountIds[query.addr] } }
            : undefined,
          isFetching: false,
        },
}));
vi.mock('../chainInfo/chainInfo', () => ({ chainInfo: {} }));
vi.mock('../wallet.utils', () => ({ getWallet: mocks.getWallet }));

const toWallet = (address: string): Wallet => ({
  address,
  shortAddress: address,
});

const switchKeplrTo = async (address: string, times = 1) => {
  mocks.getWallet.mockResolvedValue(toWallet(address));
  await act(async () => {
    for (let i = 0; i < times; i++) {
      window.dispatchEvent(new Event('keplr_keystorechange'));
    }
    // Let the listeners read the new address from Keplr
    await new Promise(resolve => setTimeout(resolve, 0));
  });
};

type RenderParams = {
  walletAddress: string;
  activeAccount?: { id: string; addr: string };
};

const renderOnAccountChange = ({
  walletAddress,
  activeAccount,
}: RenderParams) => {
  let wallet = toWallet(walletAddress);
  // Like the wallet provider: connecting sets the wallet to Keplr's address
  const connectWallet = vi.fn(async () => {
    const newWallet: Wallet = await mocks.getWallet();
    wallet = newWallet;
    act(() => rerenderHook());
    return newWallet;
  });
  const setAccountChanging = vi.fn();
  const walletConfigRef = {
    current: { getClient: async () => ({}) } as unknown as WalletConfig,
  };

  const { rerender } = renderHook(() =>
    useOnAccountChange({
      wallet,
      connectWallet,
      keplrMobileWeb: false,
      walletConfigRef,
      activeAccount: activeAccount as never,
      setAccountChanging,
    }),
  );
  const rerenderHook = () => rerender();

  return { connectWallet, setAccountChanging, rerenderHook };
};

describe('useOnAccountChange', () => {
  beforeEach(() => {
    mocks.accountIds = { [ADDR_A]: 'account-a', [ADDR_B]: 'account-b' };
    mocks.modal = { open: false, prevAddr: '' };
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('only shows the new address when signed out', async () => {
    const { connectWallet } = renderOnAccountChange({ walletAddress: ADDR_A });

    await switchKeplrTo(ADDR_B);

    await waitFor(() => expect(connectWallet).toHaveBeenCalledTimes(1));
    expect(connectWallet).toHaveBeenCalledWith({
      walletType: WalletType.Keplr,
      doLogin: false,
    });
    expect(mocks.modal.open).toBe(false);
  });

  it('does nothing when no wallet is connected', async () => {
    const { connectWallet } = renderOnAccountChange({ walletAddress: '' });

    await switchKeplrTo(ADDR_B);

    expect(mocks.getWallet).not.toHaveBeenCalled();
    expect(connectWallet).not.toHaveBeenCalled();
  });

  it('signs in once when Keplr sends the event several times', async () => {
    const { connectWallet, setAccountChanging } = renderOnAccountChange({
      walletAddress: ADDR_A,
      activeAccount: { id: 'account-a', addr: ADDR_A },
    });

    await switchKeplrTo(ADDR_B, 3);

    await waitFor(() =>
      expect(setAccountChanging).toHaveBeenLastCalledWith(false),
    );
    expect(connectWallet).toHaveBeenCalledTimes(1);
    expect(connectWallet).toHaveBeenCalledWith({
      walletType: WalletType.Keplr,
      doLogin: true,
      doLogout: true,
    });
    expect(mocks.modal.open).toBe(false);
  });

  it('does not sign in again while a switch is in progress', async () => {
    let finishLogin: () => void = () => undefined;
    const { connectWallet, rerenderHook } = renderOnAccountChange({
      walletAddress: ADDR_A,
      activeAccount: { id: 'account-a', addr: ADDR_A },
    });
    // The login waits for the Keplr popup, before the wallet changes
    connectWallet.mockImplementationOnce(
      () =>
        new Promise(resolve => {
          finishLogin = () => resolve(toWallet(ADDR_B));
        }),
    );

    await switchKeplrTo(ADDR_B);
    await waitFor(() => expect(connectWallet).toHaveBeenCalledTimes(1));
    expect(mocks.modal.open).toBe(true);

    act(() => {
      rerenderHook();
      rerenderHook();
    });
    await act(async () => finishLogin());

    await waitFor(() => expect(mocks.modal.open).toBe(false));
    expect(connectWallet).toHaveBeenCalledTimes(1);
  });

  it('reconnects without signing in when switching back', async () => {
    const { connectWallet } = renderOnAccountChange({
      walletAddress: ADDR_B,
      activeAccount: { id: 'account-a', addr: ADDR_A },
    });

    await switchKeplrTo(ADDR_A);

    await waitFor(() => expect(connectWallet).toHaveBeenCalledTimes(1));
    expect(connectWallet).toHaveBeenCalledWith({
      walletType: WalletType.Keplr,
      doLogin: false,
    });
  });
});
