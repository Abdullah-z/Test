import {View} from 'react-native';
import React from 'react';
import {useTheme, useTranslation} from '../hooks';

const LanguageHeader = () => {
  const {assets, colors, gradients, sizes} = useTheme();
  const {t} = useTranslation();
  const {locale, setLocale} = useTranslation();

  const handleLanguageButton = (lang) => {
    setLocale(lang);
  };
  return <></>;
};

export default LanguageHeader;
