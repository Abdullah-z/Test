import {Linking, Platform, View} from 'react-native';
import React from 'react';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Ionicons} from '@expo/vector-icons';
import {Text} from '../components';
import {useNavigation} from '@react-navigation/core';

const HelpSupport = () => {
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const {locale, setLocale} = useTranslation();
  const navigation = useNavigation();
  return (
    <View style={{margin: sizes.sm}}>
      <Text h4 marginBottom={sizes.sm} color={colors.text}>
        {t('ContactUs')}
      </Text>
      <View
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: sizes.sm,
        }}>
        <Ionicons
          onPress={() => Linking.openURL('https://wa.me/966550605599')}
          size={80}
          name="md-logo-whatsapp"
          color={colors.green}
        />
        <Text
          onPress={() => Linking.openURL('https://wa.me/966550605599')}
          h4
          marginHorizontal={5}>
          {t('Whatsapp')}
        </Text>
        <Text>(https://wa.me/966550605599)</Text>
      </View>
      <View
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: sizes.sm,
        }}>
        <Ionicons
          onPress={() => {
            let number = '';
            if (Platform.OS === 'ios') {
              number = 'telprompt:${800 305 3333}';
            } else {
              number = 'tel:${800 305 3333}';
            }
            Linking.openURL(number);
          }}
          size={80}
          name="call-outline"
          color={colors.text}
        />
        <Text
          onPress={() => {
            let number = '';
            if (Platform.OS === 'ios') {
              number = 'telprompt:${800 305 3333}';
            } else {
              number = 'tel:${800 305 3333}';
            }
            Linking.openURL(number);
          }}
          h4>
          {t('TollFree')}
        </Text>
        <Text>(800 305 3333)</Text>
      </View>

      <View
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: sizes.sm,
        }}>
        <Ionicons
          onPress={() => Linking.openURL('mailto:customercare@mekyal.com')}
          size={80}
          name="mail-open-outline"
          color={colors.text}
        />
        <Text h4>{t('Email')}</Text>
        <Text>(customercare@mekyal.com)</Text>
      </View>
    </View>
  );
};

export default HelpSupport;
