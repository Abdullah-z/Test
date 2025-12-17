import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Alert, Animated, Linking, StyleSheet, View} from 'react-native';

import {
  useIsDrawerOpen,
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentOptions,
  DrawerContentScrollView,
} from '@react-navigation/drawer';

import Screens from './Screens';
import {Block, Text, Switch, Button, Image} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import {ICONS} from '../constants/theme';

const Drawer = createDrawerNavigator();

/* drawer menu screens navigation */
const ScreensStackRTL = () => {
  const {colors} = useTheme();
  const isDrawerOpen = useIsDrawerOpen();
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
const DrawerContentRTL = (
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
    {
      name: t('fund-watch_'),
      to: 'FundWatch',
      icon: ICONS.kyc,
    },
    {
      name: t('transaction-history'),
      to: 'Transaction History',
      icon: ICONS.transactionhistory,
    },
    {
      name: t('cash-management'),
      to: 'CashManagement',
      icon: ICONS.myinvestment,
    },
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

  return (
    <DrawerContentScrollView
      {...props}
      scrollEnabled
      removeClippedSubviews
      renderToHardwareTextureAndroid
      contentContainerStyle={{
        paddingBottom: sizes.padding,
        backgroundColor: '#eee',
        height: '100%',
      }}>
      <Block paddingHorizontal={sizes.padding}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: sizes.sm,
          }}>
          <Image
            width={200}
            height={50}
            source={require('../../assets/logo-white.png')}
          />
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
                color={colors.primary}
                marginHorizontal={sizes.sm}
              />
              <Text
                p
                semibold={isActive}
                color={colors.primary}
                onPress={() => handleNavigation(screen.to)}>
                {screen.name}
              </Text>
            </View>
          );
        })}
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
          swipeEnabled: false,
          headerShown: false,
        }}
        drawerPosition={'right'}
        drawerType="front"
        overlayColor="transparent"
        sceneContainerStyle={{backgroundColor: 'transparent'}}
        drawerContent={(props) => <DrawerContentRTL {...props} />}
        drawerStyle={{
          width: '75%',
          borderRightWidth: 0,
          backgroundColor: 'transparent',
        }}>
        <Drawer.Screen name="Screens" component={ScreensStackRTL} />
      </Drawer.Navigator>
    </Block>
  );
};
