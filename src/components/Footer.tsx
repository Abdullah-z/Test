import {View} from 'react-native';
import React from 'react';
import {useTheme, useTranslation} from '../hooks/';
import Text from './Text';

const Footer = () => {
  const {assets, colors, gradients, sizes} = useTheme();
  const {t} = useTranslation();
  const {locale, setLocale} = useTranslation();
  const handleLanguageButton = () => {
    locale === 'en' ? setLocale('ar') : setLocale('en');
  };
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: colors.background,
        flexDirection: 'column',
      }}>
      {/* <Text color={colors.text}>{t('Title')}</Text> */}
      {/* <Text
        semibold
        size={sizes.m}
        color={colors.heading}
        onPress={() => handleLanguageButton()}>
        {locale === 'ar' ? 'English' : 'عربي'}
      </Text> */}
    </View>
  );
};

export default Footer;
