import {View, StatusBar, Pressable} from 'react-native';
import React from 'react';
import Button from './Button';
import {Ionicons} from '@expo/vector-icons';
import {useNavigation, DrawerActions} from '@react-navigation/native';
import {useTheme, useTranslation} from '../hooks';
import Image from './Image';
import SessionExpiry from '../screens/SessionExpiry';

const HeaderMain = () => {
  const navigation = useNavigation();
  const {icons, colors} = useTheme();
  const {t, locale, setLocale} = useTranslation();

  return (
    <>
      <StatusBar backgroundColor={colors.background} barStyle="dark-content" />
      <SessionExpiry />

      {/* Safe Area Substitute */}
      <View style={{backgroundColor: colors.background, paddingTop: 40}} />

      {/* Main Header Container */}
      <View
        style={{
          flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
          backgroundColor: colors.background,
          paddingVertical: 12,
          paddingHorizontal: 8,
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}>
        {/* Left Section (Menu Button) */}
        <View style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
          <Button
            style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}
            justify="center"
            onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
            <Image source={icons.menu} radius={0} color={colors.primary} />
          </Button>
        </View>

        {/* Center Section (Logo) */}
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
          }}>
          <Image
            source={icons.headerLogo}
            width={150}
            height={40}
            radius={0}
            color={colors.primary}
          />
        </View>

        {/* Right Section (Profile Icon) */}
        <View
          style={{
            flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Button
            style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}
            justify="center"
            onPress={() => navigation.navigate('Profile')}>
            <Ionicons
              name="person-outline"
              color={colors.primary}
              size={24}
              style={{marginRight: locale === 'ar' ? 0 : 4}}
            />
          </Button>
        </View>
      </View>
    </>
  );
};

export default HeaderMain;
