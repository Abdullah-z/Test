import {View, Text, Image} from 'react-native';
import React from 'react';
import {Spinner} from '@/components/ui/spinner';
import {useData, useTheme, useTranslation} from '../hooks/';
import Block from './Block';

const Loading = () => {
  const {isDark} = useData();
  const {colors, sizes} = useTheme();
  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        justifyContent: 'center',

        right: 0,
        left: 0,
        backgroundColor: 'rgba(52, 52, 52, 0.4)',
      }}>
      <Block justify="center" align="center">
        <View>
          {isDark ? (
            <Image
              style={{width: 100, height: 50}}
              source={require('../../assets/Dark_Logo.png')}
              resizeMode="contain" // Ensures the image maintains its aspect ratio without stretching
            />
          ) : (
            <Image
              style={{width: 100, height: 50}}
              source={require('../../assets/logo-white.png')}
              resizeMode="contain" // Ensures the image maintains its aspect ratio without stretching
            />
          )}
        </View>
        <View>
          <Spinner
            color={colors.primary}
            size={'large'}
            accessibilityLabel="Loading"
          />
        </View>
      </Block>
    </View>
    // <View
    //   style={{
    //     flex: 1,

    //     justifyContent: 'center',
    //     alignItems: 'center',
    //   }}>
    //   <Image
    //     style={{width: 80, height: 80}}
    //     source={require('../../assets/load.gif')}></Image>
    // </View>
  );
};

export default Loading;
