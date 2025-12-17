import {View, Text} from 'react-native';
import React from 'react';
import {useFonts} from 'expo-font';
import {useData, useTranslation} from '../hooks';

export default function HeadingComponent(props) {
  const {locale} = useTranslation();
  const {isDark} = useData();
  const [fontsLoaded] = useFonts({
    Font2: require('../assets/fonts/PTSerif-Bold.ttf'),
  });

  return (
    <Text
      style={{
        fontFamily: 'Font2',
        fontSize: props?.size,
        color: props.color,
        textAlign: locale == 'ar' ? 'right' : 'left',
      }}>
      {props.text}
    </Text>
  );
}
