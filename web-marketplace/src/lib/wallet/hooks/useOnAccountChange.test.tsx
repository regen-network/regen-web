import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Wallet } from '../wallet';
import { WalletConfig, WalletType } from '../walletsConfig/walletsConfig.types';
import { useOnAccountChange } from './useOnAccountChange';

const ADDR_A = 'regen1aaa';
const ADDR_B = 'regen1bbb';
const ADDR_C = 'regen1ccc';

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
const toAccount = (address: string) => ({
  id: mocks.accountIds[address] as string,
  addr: address,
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
  signedInAddress?: string;
  authLoading?: boolean;
  // Keep each login waiting (for the Keplr popup) until releaseLogin()
  holdLogins?: boolean;
};

const renderOnAccountChange = ({
  walletAddress,
  signedInAddress,
  authLoading = false,
  holdLogins = false,
}: RenderParams) => {
  const state = {
    wallet: toWallet(walletAddress),
    activeAccount: signedInAddress ? toAccount(signedInAddress) : undefined,
    authLoading,
  };
  // Addresses signed in with, in order
  const logins: string[] = [];
  // Ends the held login: approved in the Keplr popup, or rejected
  let releaseHeldLogin: ((approved: boolean) => void) | undefined;

  const update = (changes: Partial<typeof state>) => {
    Object.assign(state, changes);
    act(() => rerender());
  };

  // Like finalizeConnection: the wallet shows Keplr's address before the
  // login starts. The login signs out first, then signs in.
  const connectWallet = vi.fn(
    async ({ doLogin }: { walletType: WalletType; doLogin?: boolean }) => {
      const wallet: Wallet = await mocks.getWallet();
      update({ wallet });
      if (doLogin) {
        const approved = holdLogins
          ? await new Promise<boolean>(resolve => (releaseHeldLogin = resolve))
          : true;
        // Rejected: the login stops before signing out
        if (!approved) return wallet;
        logins.push(wallet.address);
        update({ activeAccount: toAccount(wallet.address) });
      }
      return wallet;
    },
  );
  const setAccountChanging = vi.fn();
  const walletConfigRef = {
    current: { getClient: async () => ({}) } as unknown as WalletConfig,
  };

  const { rerender } = renderHook(() =>
    useOnAccountChange({
      wallet: state.wallet,
      connectWallet,
      keplrMobileWeb: false,
      walletConfigRef,
      activeAccount: state.activeAccount as never,
      authLoading: state.authLoading,
      setAccountChanging,
    }),
  );

  const releaseLogin = async (approved = true) => {
    await waitFor(() => expect(releaseHeldLogin).toBeDefined());
    const release = releaseHeldLogin as (approved: boolean) => void;
    releaseHeldLogin = undefined;
    await act(async () => release(approved));
  };
  const rejectLogin = () => releaseLogin(false);

  return {
    connectWallet,
    setAccountChanging,
    state,
    logins,
    update,
    releaseLogin,
    rejectLogin,
    rerenderHook: () => act(() => rerender()),
  };
};

describe('useOnAccountChange', () => {
  beforeEach(() => {
    mocks.accountIds = {
      [ADDR_A]: 'account-a',
      [ADDR_B]: 'account-b',
      [ADDR_C]: 'account-c',
    };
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
    const { connectWallet, logins, state } = renderOnAccountChange({
      walletAddress: ADDR_A,
      signedInAddress: ADDR_A,
    });

    await switchKeplrTo(ADDR_B, 3);

    await waitFor(() => expect(state.activeAccount?.addr).toBe(ADDR_B));
    expect(logins).toEqual([ADDR_B]);
    expect(connectWallet).toHaveBeenCalledTimes(1);
    expect(connectWallet).toHaveBeenCalledWith({
      walletType: WalletType.Keplr,
      doLogin: true,
      doLogout: true,
    });
    await waitFor(() => expect(mocks.modal.open).toBe(false));
  });

  it('does not sign in again while a switch is in progress', async () => {
    const { logins, rerenderHook, releaseLogin, state } = renderOnAccountChange(
      {
        walletAddress: ADDR_A,
        signedInAddress: ADDR_A,
        holdLogins: true,
      },
    );

    await switchKeplrTo(ADDR_B);
    // The wallet already shows B while the login waits for the Keplr popup
    await waitFor(() => expect(state.wallet.address).toBe(ADDR_B));
    expect(mocks.modal.open).toBe(true);
    rerenderHook();
    rerenderHook();
    await releaseLogin();

    await waitFor(() => expect(mocks.modal.open).toBe(false));
    expect(logins).toEqual([ADDR_B]);
  });

  it('signs in with an address selected while the login signs out', async () => {
    const { logins, update, releaseLogin, state } = renderOnAccountChange({
      walletAddress: ADDR_A,
      signedInAddress: ADDR_A,
      holdLogins: true,
    });

    await switchKeplrTo(ADDR_B);
    await waitFor(() => expect(state.wallet.address).toBe(ADDR_B));
    // The login for B has signed out of A and not signed in with B yet
    update({ activeAccount: undefined });
    await switchKeplrTo(ADDR_C);
    await releaseLogin();
    await releaseLogin();

    await waitFor(() => expect(state.activeAccount?.addr).toBe(ADDR_C));
    expect(logins).toEqual([ADDR_B, ADDR_C]);
    await waitFor(() => expect(mocks.modal.open).toBe(false));
  });

  it('signs in with a queued address that another connection already shows', async () => {
    const { logins, update, releaseLogin, state } = renderOnAccountChange({
      walletAddress: ADDR_A,
      signedInAddress: ADDR_A,
      holdLogins: true,
    });

    await switchKeplrTo(ADDR_B);
    await waitFor(() => expect(state.wallet.address).toBe(ADDR_B));
    await switchKeplrTo(ADDR_C);
    // useAutoConnect reconnects Keplr's address when the accounts refresh
    update({ wallet: toWallet(ADDR_C) });
    await releaseLogin();
    await releaseLogin();

    await waitFor(() => expect(state.activeAccount?.addr).toBe(ADDR_C));
    expect(logins).toEqual([ADDR_B, ADDR_C]);
  });

  it('waits for the accounts to load before deciding', async () => {
    const { connectWallet, logins, update, state } = renderOnAccountChange({
      walletAddress: ADDR_A,
      authLoading: true,
    });

    await switchKeplrTo(ADDR_B);
    expect(connectWallet).not.toHaveBeenCalled();
    update({ authLoading: false, activeAccount: toAccount(ADDR_A) });

    await waitFor(() => expect(state.activeAccount?.addr).toBe(ADDR_B));
    expect(logins).toEqual([ADDR_B]);
  });

  it('does not sign in again after switching back during a login', async () => {
    const { connectWallet, logins, rejectLogin, setAccountChanging, state } =
      renderOnAccountChange({
        walletAddress: ADDR_A,
        signedInAddress: ADDR_A,
        holdLogins: true,
      });

    await switchKeplrTo(ADDR_B);
    await waitFor(() => expect(state.wallet.address).toBe(ADDR_B));
    await switchKeplrTo(ADDR_A);
    // The account lookup for A fails
    delete mocks.accountIds[ADDR_A];
    await rejectLogin();

    await waitFor(() =>
      expect(setAccountChanging).toHaveBeenLastCalledWith(false),
    );
    expect(state.wallet.address).toBe(ADDR_A);
    expect(state.activeAccount?.addr).toBe(ADDR_A);
    expect(logins).toEqual([]);
    expect(connectWallet).toHaveBeenCalledTimes(2);
    expect(connectWallet).toHaveBeenLastCalledWith({
      walletType: WalletType.Keplr,
      doLogin: false,
      doLogout: false,
    });
    expect(mocks.modal.open).toBe(false);
  });

  it('clears a queued switch when the wallet disconnects', async () => {
    const { connectWallet, update, rejectLogin, setAccountChanging, state } =
      renderOnAccountChange({
        walletAddress: ADDR_A,
        signedInAddress: ADDR_A,
        holdLogins: true,
      });

    await switchKeplrTo(ADDR_B);
    await waitFor(() => expect(state.wallet.address).toBe(ADDR_B));
    await switchKeplrTo(ADDR_C);
    update({ wallet: toWallet('') });
    await rejectLogin();

    expect(setAccountChanging).toHaveBeenLastCalledWith(false);
    expect(mocks.modal.open).toBe(false);
    expect(connectWallet).toHaveBeenCalledTimes(1);
  });

  it('reconnects without signing in when switching back', async () => {
    const { connectWallet } = renderOnAccountChange({
      walletAddress: ADDR_B,
      signedInAddress: ADDR_A,
    });

    await switchKeplrTo(ADDR_A);

    await waitFor(() => expect(connectWallet).toHaveBeenCalledTimes(1));
    expect(connectWallet).toHaveBeenCalledWith({
      walletType: WalletType.Keplr,
      doLogin: false,
    });
  });
});
