import React, {useCallback, useContext, useEffect, useState} from 'react';
import Storage from '@react-native-async-storage/async-storage';

import {IUseData, ITheme} from '../constants/types';

import {light} from '../constants';
import {dark} from '../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const DataContext = React.createContext({});

interface IUserDetails {
  FirstName: string;
  Role: string;
}

export const DataProvider = ({children}: {children: React.ReactNode}) => {
  const [isDark, setIsDark] = useState(false);
  const [theme, setTheme] = useState<ITheme>(light);
  const [id, setId] = useState();
  const [token, setToken] = useState('');
  const [firstName, setFirstName] = useState('');
  const [role, setRole] = useState('');
  const [balance, setBalance] = useState('');
  const [IBAN, setIBAN] = useState('');
  const [DBID, setDBID] = useState();
  const [isBioAct, setIsBioAct] = useState('');
  const [userBioID, setUserBioID] = useState('');
  const [pushNotifToken, setPushNotifToken] = useState();
  const [userData, setUserData] = useState({});
  const [cr_Id, setCr_Id] = useState();
  const [holding, setHolding] = useState([]);
  const [balanceData, setBalanceData] = useState(0);
  const [show_Alert, setShow_Alert] = useState(false);

  console.log('-->', token);

  useEffect(() => {
    async function getData() {
      let BIO = await AsyncStorage.getItem('biokey');
      setIsBioAct(BIO);
      let ID = await AsyncStorage.getItem('USER_ID_KEY');
      setUserBioID(ID);
    }
    getData();
  }, []);

  const updateBiometricStatus = async () => {
    await AsyncStorage.setItem('biokey', isBioAct);
  };

  useEffect(() => {
    updateBiometricStatus();
  }, [isBioAct]);

  // get isDark mode from storage
  const getIsDark = useCallback(async () => {
    // get preferance gtom storage
    const isDarkJSON = await Storage.getItem('isDark');

    if (isDarkJSON !== null) {
      // set isDark / compare if has updated
      setIsDark(JSON.parse(isDarkJSON));
    }
  }, [setIsDark]);

  // handle isDark mode
  const handleIsDark = useCallback(
    (payload: boolean) => {
      // set isDark / compare if has updated
      setIsDark(payload);
      // save preferance to storage
      Storage.setItem('isDark', JSON.stringify(payload));
    },
    [setIsDark],
  );

  // get initial data for: isDark & language
  useEffect(() => {
    getIsDark();
  }, [getIsDark]);

  // change theme based on isDark updates
  useEffect(() => {
    setTheme(isDark ? dark : light);
  }, [isDark]);

  const contextValue = {
    id,
    setId,
    isDark,
    handleIsDark,
    theme,
    userData,
    setUserData,
    cr_Id,
    setCr_Id,
    setTheme,
    token,
    setToken,
    role,
    setRole,
    firstName,
    setFirstName,
    balance,
    setBalance,
    IBAN,
    setIBAN,
    DBID,
    setDBID,
    isBioAct,
    setIsBioAct,
    pushNotifToken,
    setPushNotifToken,
    userBioID,
    setUserBioID,
    holding,
    setHolding,
    balanceData,
    setBalanceData,
    show_Alert,
    setShow_Alert,
  };

  return (
    <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext) as IUseData;
