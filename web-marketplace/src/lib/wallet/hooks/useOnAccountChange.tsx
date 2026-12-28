import {
  MutableRefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ApolloClient,
  NormalizedCacheObject,
  useApolloClient,
} from '@apollo/client';
import { useQuery } from '@tanstack/react-query';
import { useAtom, useSetAtom } from 'jotai';

import { AccountByIdQuery } from 'generated/graphql';
import { UseStateSetter } from 'types/react/use-state';
import { selectedLanguageAtom } from 'lib/atoms/languageSwitcher.atoms';
import { accountSwitchModalAtom } from 'lib/atoms/modals.atoms';
import { getCsrfTokenQuery } from 'lib/queries/react-query/registry-server/getCsrfTokenQuery/getCsrfTokenQuery';
import { getAccountByAddrQuery } from 'lib/queries/react-query/registry-server/graphql/getAccountByAddrQuery/getAccountByAddrQuery';

import { chainInfo } from '../chainInfo/chainInfo';
import { Wallet } from '../wallet';
import { getWallet } from '../wallet.utils';
import { WalletConfig, WalletType } from '../walletsConfig/walletsConfig.types';
import { ConnectWalletType } from './useConnectWallet';

type Props = {
  wallet: Wallet;
  connectWallet: ConnectWalletType;
  keplrMobileWeb: boolean;
  walletConfigRef: MutableRefObject<WalletConfig | undefined>;
  activeAccount?: AccountByIdQuery['accountById'];
  // True while the signed-in accounts are being loaded or refreshed: until
  // then, activeAccount doesn't say whether the user is signed in.
  authLoading?: boolean;
  authenticatedAccountIds?: string[];
  setAccountChanging: UseStateSetter<boolean>;
};

export const useOnAccountChange = ({
  wallet,
  connectWallet,
  keplrMobileWeb,
  walletConfigRef,
  activeAccount,
  authLoading = false,
  setAccountChanging,
}: Props): void => {
  // Address selected in Keplr that the effect below still has to handle: sign
  // in with it if it belongs to another account than the signed-in one.
  const [newWallet, setNewWallet] = useState<Wallet | undefined>();
  // Same as newWallet, readable when a switch ends.
  const newWalletRef = useRef<Wallet | undefined>();
  // Set while a switch is being handled, so that it is handled only once even
  // if the effect below runs again before it ends: each run would otherwise
  // start another login (a nonce request and a Keplr popup).
  const switchingRef = useRef(false);
  // Same as switchingRef, as state: runs the effect again once a switch ends,
  // in case the user switched to yet another address meanwhile.
  const [switching, setSwitching] = useState(false);
  const [selectedLanguage] = useAtom(selectedLanguageAtom);
  const graphqlClient =
    useApolloClient() as ApolloClient<NormalizedCacheObject>;
  const { data: accountByAddr, isFetching } = useQuery(
    getAccountByAddrQuery({
      client: graphqlClient,
      addr: newWallet?.address ?? '',
      enabled: !!newWallet?.address && !!graphqlClient,
      languageCode: selectedLanguage,
    }),
  );
  const { data: token } = useQuery(getCsrfTokenQuery({}));
  const setAccountSwitchModalAtom = useSetAtom(accountSwitchModalAtom);

  // Keplr can send its event more than once for one switch: keep the same
  // object for the same address, so the switch runs only once.
  const queueWallet = useCallback((queued: Wallet | undefined) => {
    if (newWalletRef.current?.address === queued?.address) return;
    newWalletRef.current = queued;
    setNewWallet(queued);
  }, []);

  // Follow the address selected in Keplr
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const listener = async (): Promise<void> => {
      // No wallet connected: nothing to follow.
      if (!wallet?.address) return;

      // If using Keplr mobile browser, just connect to the new address automatically.
      // This is because Keplr mobile browser or WalletConnect do not support signArbitrary (used in login).
      // We are unable to listen on the event with WalletConnect so it's not checked here.
      if (keplrMobileWeb) {
        connectWallet({ walletType: WalletType.Keplr, doLogin: false });
        return;
      }

      const walletClient = await walletConfigRef.current?.getClient({
        chainInfo,
      });
      const _newWallet = await getWallet({
        walletClient,
        walletConfig: walletConfigRef.current,
      });
      if (!_newWallet) return;

      // During a switch, the signed-in account is about to change (the login
      // signs out first), and while accounts load it isn't known yet: let the
      // effect below handle the address once both are settled.
      if (switchingRef.current || authLoading) {
        queueWallet(_newWallet);
        return;
      }

      // Signed out: there is no marketplace account to switch, only show the
      // new address. The user signs in with it when they choose to.
      if (!activeAccount) {
        if (_newWallet.address !== wallet.address) {
          await connectWallet({ walletType: WalletType.Keplr, doLogin: false });
        }
        return;
      }

      if (activeAccount.addr !== _newWallet.address) {
        setAccountChanging(true);
        queueWallet(_newWallet);
      } else {
        // The following is to handle the case where the user switches to another account,
        // but then decide to switch back to the first account without logging in with the new one.
        await connectWallet({
          walletType: WalletType.Keplr,
          doLogin: false,
        });
        queueWallet(undefined);
        setAccountSwitchModalAtom(atom => void (atom.open = false));
        setAccountChanging(false);
      }
    };

    window.addEventListener('keplr_keystorechange', listener);

    return () => {
      window.removeEventListener('keplr_keystorechange', listener);
    };
  }, [
    wallet,
    connectWallet,
    keplrMobileWeb,
    walletConfigRef,
    setAccountChanging,
    activeAccount,
    authLoading,
    queueWallet,
    setAccountSwitchModalAtom,
  ]);

  // Wallet disconnected: drop the queued address and the switch UI. A switch
  // that is still running doesn't reset them once it ends, as the queued
  // address isn't the one it handled.
  useEffect(() => {
    if (wallet?.address) return;
    queueWallet(undefined);
    setAccountSwitchModalAtom(atom => void (atom.open = false));
    setAccountChanging(false);
  }, [
    wallet?.address,
    queueWallet,
    setAccountSwitchModalAtom,
    setAccountChanging,
  ]);

  // Sign in with the queued address if it belongs to another account than
  // the signed-in one, otherwise only show it.
  useEffect(() => {
    if (
      switching ||
      switchingRef.current ||
      authLoading ||
      !newWallet ||
      isFetching ||
      !wallet?.address
    ) {
      return;
    }

    // Compare with the signed-in account, not with the wallet address: another
    // connection (such as useAutoConnect) may already show the queued address
    // while the session still belongs to another account. The address check
    // comes first: the account lookup can fail.
    const newAccountId = accountByAddr?.accountByAddr?.id;
    const doLogin =
      !!activeAccount &&
      newWallet.address !== activeAccount.addr &&
      newAccountId !== activeAccount.id;
    if (doLogin && !token) return;

    const handled = newWallet;
    switchingRef.current = true;
    setSwitching(true);
    if (doLogin) {
      setAccountChanging(true);
      setAccountSwitchModalAtom(
        atom =>
          void ((atom.open = true),
          (atom.prevAddr = activeAccount?.addr || wallet.address)),
      );
    }
    const switchAccount = async (): Promise<void> => {
      try {
        await connectWallet({
          walletType: WalletType.Keplr,
          doLogin,
          doLogout: doLogin,
        });
      } finally {
        // An address selected meanwhile stays queued, and its switch starts
        // once this one has ended.
        if (newWalletRef.current?.address === handled.address) {
          queueWallet(undefined);
          setAccountSwitchModalAtom(atom => void (atom.open = false));
          setAccountChanging(false);
        }
        switchingRef.current = false;
        setSwitching(false);
      }
    };

    switchAccount();
  }, [
    switching,
    authLoading,
    connectWallet,
    isFetching,
    newWallet,
    queueWallet,
    setAccountChanging,
    wallet?.address,
    activeAccount,
    accountByAddr?.accountByAddr?.id,
    token,
    setAccountSwitchModalAtom,
  ]);
};
