import React, {useEffect} from 'react';
import {Platform, StatusBar} from 'react-native';
import {useFonts} from 'expo-font';
import AppLoading from 'expo-app-loading';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';

import Menu from './Menu';
import {
  useData,
  ThemeProvider,
  TranslationProvider,
  useTranslation,
} from '../hooks';
import MenuRTL from './MenuRTL';
import {navigationRef} from '../services/NavigationService';

export default () => {
  const {isDark, theme, setTheme} = useData();
  const {t} = useTranslation();
  const {locale, setLocale} = useTranslation();
  /* set the status bar based on isDark constant */
  useEffect(() => {
    Platform.OS === 'android' && StatusBar.setTranslucent(true);
    StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content');
    return () => {
      StatusBar.setBarStyle('default');
    };
  }, [isDark]);

  // load custom fonts
  const [fontsLoaded] = useFonts({
    'PTSerif': theme.assets.PTSerif,
    'OpenSans-Light': theme.assets.OpenSansLight,
    'OpenSans-Regular': theme.assets.OpenSansRegular,
    'OpenSans-SemiBold': theme.assets.OpenSansSemiBold,
    'OpenSans-ExtraBold': theme.assets.OpenSansExtraBold,
    'OpenSans-Bold': theme.assets.OpenSansBold,
    'Mahdi-Regular': theme.assets.MahdiRegular,
    'Tajawal-Light': theme.assets.TajawalLight,
    'Tajawal-Regular': theme.assets.TajawalRegular,
    'Tajawal-SemiBold': theme.assets.TajawalSemiBold,
    'Tajawal-ExtraBold': theme.assets.TajawalExtraBold,
    'Tajawal-Bold': theme.assets.TajawalBold,
  });

  if (!fontsLoaded) {
    return <></>;
  }

  const navigationTheme = {
    ...DefaultTheme,
    dark: isDark,
    colors: {
      ...DefaultTheme.colors,
      border: 'rgba(0,0,0,0)',
      text: String(theme.colors.text),
      card: String(theme.colors.card),
      primary: String(theme.colors.primary),
      notification: String(theme.colors.primary),
      background: String(theme.colors.background),
    },
  };

  return (
    <TranslationProvider>
      <ThemeProvider theme={theme} setTheme={setTheme}>
        <NavigationContainer theme={navigationTheme} ref={navigationRef}>
          {locale === 'ar' ? <MenuRTL /> : <Menu />}
        </NavigationContainer>
      </ThemeProvider>
    </TranslationProvider>
  );
};
