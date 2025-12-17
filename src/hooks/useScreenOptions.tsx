import React from 'react';
import {Text, TouchableOpacity, StatusBar} from 'react-native';
import {
  StackHeaderTitleProps,
  CardStyleInterpolators,
} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/core';
import {DrawerActions} from '@react-navigation/native';
import {StackHeaderOptions} from '@react-navigation/stack/lib/typescript/src/types';

import {useData} from './useData';
import {useTranslation} from './useTranslation';
import useTheme from '../hooks/useTheme';
import {getUserDetail} from '../services/common-data-service';

import Image from '../components/Image';
import Button from '../components/Button';
import Block from '../components/Block';
import {Ionicons} from '@expo/vector-icons';

export default () => {
  const {t} = useTranslation();
  const {user} = useData();
  const navigation = useNavigation();
  const {icons, colors, gradients, sizes} = useTheme();
  const {locale} = useTranslation();

  const handleAvatar = () => {
    navigation.navigate('Profile');
  };

  const menu = {
    headerStyle: {elevation: 5, backgroundColor: colors.primary},
    headerTitleAlign: 'center',
    headerLeftContainerStyle: {paddingLeft: sizes.s},
    tabBarHideOnKeyboard: true,
    headerRightContainerStyle: {paddingRight: sizes.s},
    cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,

    headerTitle: ({children}: StackHeaderTitleProps) => (
      <Text style={{color: colors.white}}>{children}</Text>
    ),

    // Header Left
    headerLeft: () =>
      locale === 'ar' ? (
        <Block row flex={0}>
          <StatusBar backgroundColor={colors.primary} barStyle="dark-content" />
          <Button
            onPress={handleAvatar}
            shadow={false}
            radius={sizes.m}
            marginHorizontal={sizes.sm}>
            <Ionicons
              name="person-outline"
              color={colors.white}
              size={24}
              style={{marginRight: 4}}
            />
          </Button>
        </Block>
      ) : (
        <Button
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
          <Image source={icons.menu} radius={0} color={colors.white} />
        </Button>
      ),

    // Header Right
    headerRight: () =>
      locale === 'ar' ? (
        <Button
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
          <Image source={icons.menu} radius={0} color={colors.white} />
        </Button>
      ) : (
        <Block row flex={0}>
          <StatusBar backgroundColor={colors.primary} barStyle="dark-content" />
          <Button
            onPress={handleAvatar}
            shadow={false}
            radius={sizes.m}
            marginHorizontal={sizes.sm}>
            <Ionicons
              name="person-outline"
              color={colors.white}
              size={24}
              style={{marginRight: 4}}
            />
          </Button>
        </Block>
      ),
  } as StackHeaderOptions;

  // Custom configurations
  const options = {
    stack: menu,

    components: {
      ...menu,
      headerTitle: () => <Text>{t('navigation.components')}</Text>,
      headerRight: () => null,
      headerLeft: () => (
        <Button
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
          <Image source={icons.menu} radius={0} color={colors.white} />
        </Button>
      ),
    },

    pro: {
      ...menu,
      headerTransparent: false,
      headerTitle: () => <Text>{t('Title')}</Text>,
      headerRight: () => null,
      headerLeft: () => (
        <Button
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
          <Image source={icons.menu} radius={0} color={colors.white} />
        </Button>
      ),
    },

    back: {
      ...menu,
      headerRight: () => null,
      headerLeft: () => (
        <Button onPress={() => navigation.goBack()}>
          <Image
            radius={0}
            width={10}
            height={18}
            color={colors.icon}
            source={icons.arrow}
            transform={[{rotate: '180deg'}]}
          />
        </Button>
      ),
    },

    profile: {
      ...menu,
      headerRight: () => (
        <Block row flex={0} align="center" marginRight={sizes.padding}>
          <TouchableOpacity
            style={{marginRight: sizes.sm}}
            onPress={() =>
              navigation.navigate('Screens', {
                screen: 'Notifications',
              })
            }>
            <Image source={icons.bell} radius={0} color={colors.icon} />
            <Block
              flex={0}
              right={0}
              width={sizes.s}
              height={sizes.s}
              radius={sizes.xs}
              position="absolute"
              gradient={gradients?.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.dispatch(
                DrawerActions.jumpTo('Screens', {screen: 'Profile'}),
              )
            }>
            <Image
              radius={6}
              width={24}
              height={24}
              source={{uri: user.avatar}}
            />
          </TouchableOpacity>
        </Block>
      ),
    },
  };

  return options;
};
