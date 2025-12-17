import i18n from 'i18n-js';
import * as Localization from 'expo-localization';
import Storage from '@react-native-async-storage/async-storage';
import React, {useCallback, useContext, useEffect, useState} from 'react';

import translations from '../constants/translations/';
import {ITranslate} from '../constants/types';
import {loadOptions} from '@babel/core';

export const TranslationContext = React.createContext({});

export const TranslationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [locale, setLocale] = useState('en');
  console.log('locale' + locale);

  // Set the locale once at the beginning of your app.
  i18n.locale = locale;
  // Set the key-value pairs for the different languages you want to support.
  i18n.translations = translations;
  // When a value is missing from a language it'll fallback to another language with the key present.
  i18n.fallbacks = true;

  const t = useCallback(
    (scope: i18n.Scope, options?: i18n.TranslateOptions) => {
      return i18n.t(scope, {...options, locale});
    },
    [locale],
  );
  const getLocale = useCallback(async () => {
    console.log('locale updated' + locale);
    const localeJSON = await Storage.getItem('locale');

    setLocale(localeJSON !== null ? localeJSON : Localization.locale);
  }, []);

  const storeLocale = async (value) => {
    try {
      await Storage.setItem('locale', value);
      console.log('locale updated');
    } catch (e) {
      // saving error
    }
  };

  // useEffect(() => {
  //   getLocale();
  // }, []);

  useEffect(() => {
    storeLocale(locale);
  }, [locale]);

  const contextValue = {
    t,
    locale,
    setLocale,
    translate: t,
  };

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
};
export const useTranslation = () =>
  useContext(TranslationContext) as ITranslate;
