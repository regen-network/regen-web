import { MutableRefObject, useEffect, useRef, useState } from 'react';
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
  authenticatedAccountIds?: string[];
  setAccountChanging: UseStateSetter<boolean>;
};

export const useOnAccountChange = ({
  wallet,
  connectWallet,
  keplrMobileWeb,
  walletConfigRef,
  activeAccount,
  setAccountChanging,
}: Props): void => {
  // Address the user switched to in Keplr, while signed in with another one.
  const [newWallet, setNewWallet] = useState<Wallet | undefined>();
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
        setAccountSwitchModalAtom(
          atom => void ((atom.open = true), (atom.prevAddr = wallet.address)),
        );
        // Keplr can send this event more than once for one switch: keep the
        // same object for the same address, so the switch runs only once.
        setNewWallet(current =>
          current?.address === _newWallet.address ? current : _newWallet,
        );
      } else {
        // The following is to handle the case where the user switches to another account,
        // but then decide to switch back to the first account without logging in with the new one.
        await connectWallet({
          walletType: WalletType.Keplr,
          doLogin: false,
        });
        setNewWallet(undefined);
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
    setAccountSwitchModalAtom,
  ]);

  // Sign in with the new address if it belongs to another account
  useEffect(() => {
    if (
      switching ||
      switchingRef.current ||
      !newWallet ||
      isFetching ||
      !wallet?.address ||
      newWallet.address === wallet.address
    ) {
      return;
    }

    const newAccountId = accountByAddr?.accountByAddr?.id;
    const doLogin = !!activeAccount && newAccountId !== activeAccount.id;
    if (doLogin && !token) return;

    switchingRef.current = true;
    setSwitching(true);
    const switchAccount = async (): Promise<void> => {
      try {
        await connectWallet({
          walletType: WalletType.Keplr,
          doLogin,
          doLogout: doLogin,
        });
      } finally {
        // Keep an address the user switched to while this one was handled
        setNewWallet(current =>
          current?.address === newWallet.address ? undefined : current,
        );
        setAccountSwitchModalAtom(atom => void (atom.open = false));
        setAccountChanging(false);
        switchingRef.current = false;
        setSwitching(false);
      }
    };

    switchAccount();
  }, [
    switching,
    connectWallet,
    isFetching,
    newWallet,
    setAccountChanging,
    wallet?.address,
    activeAccount,
    accountByAddr?.accountByAddr?.id,
    token,
    setAccountSwitchModalAtom,
  ]);
};
