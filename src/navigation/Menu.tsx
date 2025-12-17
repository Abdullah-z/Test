import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Alert,
  Animated,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import {
  useDrawerStatus,
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentOptions,
  DrawerContentScrollView,
} from '@react-navigation/drawer';

import Screens from './Screens';
import {Block, Text, Switch, Button, Image} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import {ICONS} from '../constants/theme';
import {
  getLatestToken,
  KYC_url,
  menuToken,
  REACT_APP_API_URL,
  USERDATA_KEY,
} from '../services/common-data-service';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RsaHelperService from '../services/RsaHelperService';
import * as WebBrowser from 'expo-web-browser';

const Drawer = createDrawerNavigator();

/* drawer menu screens navigation */
const ScreensStack = () => {
  const {colors} = useTheme();
  const isDrawerOpen = useDrawerStatus() === 'open';
  const animation = useRef(new Animated.Value(0)).current;

  const scale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.88],
  });

  const borderRadius = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16],
  });

  const animatedStyle = {
    borderRadius: borderRadius,
    transform: [{scale: scale}],
  };

  useEffect(() => {
    Animated.timing(animation, {
      duration: 200,
      useNativeDriver: true,
      toValue: isDrawerOpen ? 1 : 0,
    }).start();
  }, [isDrawerOpen, animation]);

  return (
    <Animated.View
      style={StyleSheet.flatten([
        animatedStyle,
        {
          flex: 1,
          overflow: 'hidden',
          borderColor: '#f8f9fa',
          borderWidth: isDrawerOpen ? 1 : 0,
        },
      ])}>
      {/*  */}
      <Screens />
    </Animated.View>
  );
};

/* custom drawer menu */
const DrawerContent = (
  props: DrawerContentComponentProps<DrawerContentOptions>,
) => {
  const {navigation} = props;
  const {t} = useTranslation();
  const {isDark, handleIsDark} = useData();
  const [active, setActive] = useState('Home');
  const {assets, colors, gradients, sizes} = useTheme();
  const labelColor = colors.text;
  const {locale, setLocale} = useTranslation();

  const handleLanguageButton = () => {
    locale === 'en' ? setLocale('ar') : setLocale('en');
  };

  const handleNavigation = useCallback(
    (to) => {
      setActive(to);
      navigation.navigate(to);
    },
    [navigation, setActive],
  );

  const handleWebLink = useCallback((url) => Linking.openURL(url), []);

  // screen list for Drawer menu
  const screens = [
    // {
    //   name: t('dashboard'),
    //   to: 'Home',
    //   icon: ICONS.home,
    // },
    // {
    //   name: t('fund-watch_'),
    //   to: 'FundWatch',
    //   icon: ICONS.kyc,
    // },

    {
      name: t('holding'),
      to: 'Holding',
      icon: ICONS.myinvestment,
    },

    // {
    //   name: t('transaction-history'),
    //   to: 'Transaction History',
    //   icon: ICONS.transactionhistory,
    // },

    {
      name: t('reports'),
      to: 'reports',
      icon: ICONS.reports,
    },

    // {
    //   name: t('ConflictOfInterest'),
    //   to: 'ConflictInterestPolicy',
    //   icon: ICONS.conflict,
    // },
    // {
    //   name: t('InquiriesComplaints'),
    //   to: 'Complaints',
    //   icon: ICONS.complaints,
    // },
    // {
    //   name: t('Notifications'),
    //   to: 'Notifications',
    //   icon: ICONS.notification,
    // },
    // {
    //   name: t('Messages'),
    //   to: 'Messages',
    //   icon: ICONS.messages,
    // },
  ];

  const [token, setToken] = useState<string | null>(null);
  // 🔑 Fetch token from AsyncStorage

  const fetchToken = async () => {
    try {
      let authData = await AsyncStorage.getItem(USERDATA_KEY);
      if (authData) {
        let parsed = JSON.parse(authData);
        console.log('<<', parsed);
        setToken(parsed?.token || '');
      }
      return parsed?.token;
    } catch (error) {
      console.log('Error fetching token:', error);
    }
  };

  const rsaHelper = new RsaHelperService();

  const openUpdateKYC = async (b64token) => {
    await WebBrowser.openBrowserAsync(
      `https://ashmore.sa/sso?token=${b64token}`,
      {
        showTitle: true,
        toolbarColor: '#ffffff',
        secondaryToolbarColor: '#000000',
        controlsColor: '#007AFF',
        dismissButtonStyle: 'done',
      },
    );
  };

  return (
    <DrawerContentScrollView
      {...props}
      scrollEnabled
      removeClippedSubviews
      renderToHardwareTextureAndroid
      contentContainerStyle={{
        paddingBottom: sizes.padding,
        backgroundColor: isDark ? colors.black : '#eee',
        height: '100%',
      }}>
      <Block paddingHorizontal={sizes.padding}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: sizes.sm,
          }}>
          {isDark ? (
            <Image
              width={150}
              height={40}
              source={require('../../assets/Dark_Logo.png')}
            />
          ) : (
            <Image
              width={150}
              height={40}
              source={require('../../assets/logo-white.png')}
            />
          )}
        </View>

        {screens?.map((screen, index) => {
          const isActive = active === screen.to;
          return (
            <View
              key={`menu-screen-${screen.name}-${index}`}
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                justifyContent: 'flex-start',
                marginVertical: sizes.sm,
              }}>
              <Image
                radius={0}
                width={20}
                height={20}
                source={screen.icon}
                color={isDark ? colors.white : colors.primary}
                marginHorizontal={sizes.sm}
              />
              <Text
                p
                semibold={isActive}
                color={isDark ? colors.white : colors.primary}
                onPress={() => handleNavigation(screen.to)}>
                {screen.name}
              </Text>
            </View>
          );
        })}
        <View
          style={{
            flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
            justifyContent: 'flex-start',
            marginVertical: sizes.sm,
          }}>
          <Image
            radius={0}
            width={20}
            height={20}
            source={ICONS.conflict}
            color={isDark ? colors.white : colors.primary}
            marginHorizontal={sizes.sm}
          />
          <Text
            p
            color={isDark ? colors.white : colors.primary}
            onPress={async () => {
              const token = await getLatestToken();
              console.log('TOKEN ON MN:', token);
              const encToken = rsaHelper.encryptWithPublicKey(token);
              const b64token = global.btoa(
                unescape(encodeURIComponent(encToken)),
              );

              // navigation.navigate()

              openUpdateKYC(b64token);
            }}>
            {t('update_kyc')}
          </Text>
        </View>

        {/* <Pressable onPress={() => navigation.navigate('KYCMain')}>
          <Text>KYC</Text>
        </Pressable> */}
      </Block>
    </DrawerContentScrollView>
  );
};

/* drawer menu navigation */
export default () => {
  const {gradients} = useTheme();
  const {locale, setLocale} = useTranslation();

  return (
    <Block gradient={gradients.light}>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          swipeEnabled: false,
        }}
        drawerPosition={'left'}
        drawerType="front"
        overlayColor="transparent"
        sceneContainerStyle={{backgroundColor: 'transparent'}}
        drawerContent={(props) => <DrawerContent {...props} />}
        drawerStyle={{
          width: '75%',
          borderRightWidth: 0,
          backgroundColor: 'transparent',
        }}>
        <Drawer.Screen name="Screens" component={ScreensStack} />
      </Drawer.Navigator>
    </Block>
  );
};
