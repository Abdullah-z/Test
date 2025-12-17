import {View, Text} from 'react-native';
import React from 'react';
import {useFonts} from 'expo-font';
import {useData, useTheme} from '../hooks';

export default function SaudiSymbol(props) {
  const {colors} = useTheme();
  const {isDark} = useData();
  const [fontsLoaded] = useFonts({
    Font2: require('../assets/fonts/saudi_riyal.ttf'),
  });
  return (
    <Text
      style={{
        fontFamily: 'Font2',
        fontSize: props?.size,
        color: isDark ? colors.white : colors.primary,
      }}>
      
    </Text>
  );
}
