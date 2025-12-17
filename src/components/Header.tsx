import React from 'react';
import {View, Pressable, StatusBar, Platform} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useNavigation} from '@react-navigation/core';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTranslation, useTheme} from '../hooks';
import {Text} from '../components';
import SessionExpiry from '../screens/SessionExpiry';

const Header = (props) => {
  const navigation = useNavigation();
  const {colors} = useTheme();
  const {t, locale} = useTranslation();
  const insets = useSafeAreaInsets();

  // Get the correct status bar height for both platforms
  const statusBarHeight =
    Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;

  return (
    <View style={{backgroundColor: colors.primary, zIndex: 9999}}>
      <StatusBar backgroundColor={colors.primary} barStyle="dark-content" />
      <SessionExpiry />

      {/* Safe area top padding */}
      <View
        style={{
          height: statusBarHeight,
          backgroundColor: colors.primary,
        }}
      />

      {/* Header container */}
      <View
        style={{
          backgroundColor: colors.primary,
          paddingHorizontal: 8,
          paddingVertical: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}>
        {/* Row container for direction handling */}
        <View
          style={{
            flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
            alignItems: 'center',
            width: '100%',
          }}>
          {/* Left: Back button */}
          <View style={{width: '30%'}}>
            <Pressable onPress={() => navigation.goBack()}>
              <View
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  alignItems: 'center',
                }}>
                <Ionicons
                  name={
                    locale === 'ar'
                      ? 'chevron-forward-outline'
                      : 'chevron-back-outline'
                  }
                  color={colors.white}
                  size={24}
                />
                <Text p color={colors.white}>
                  {t('Back')}
                </Text>
              </View>
            </Pressable>
          </View>

          {/* Center: Title */}
          <View
            style={{
              width: '40%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text size={15} color={colors.white} center>
              {props?.title}
            </Text>
          </View>

          {/* Right: Empty space */}
          <View style={{width: '30%'}} />
        </View>
      </View>
    </View>
  );
};

export default Header;
