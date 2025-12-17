import {View} from 'react-native';
import React from 'react';

import {Button, Text} from '../components';
import {useNavigation} from '@react-navigation/core';
import {useData, useTheme, useTranslation} from '../hooks/';
import PDFReader, {Props} from 'rn-pdf-reader-js';
import * as Sharing from 'expo-sharing';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export default function OTPScreen({route}) {
  const {colors, sizes} = useTheme();
  const navigation = useNavigation();
  const {locale} = useTranslation();
  const {url} = route.params;
  const {t} = useTranslation();
  const insets = useSafeAreaInsets();
  class MyPDFReader extends PDFReader {
    constructor(props: Props | Readonly<Props>) {
      super(props);
      this.state = {...this.state, renderedOnce: true};
    }
  }

  const isLocalFile = url.startsWith('file://'); // Check if URL is a local file URL

  const saveFile = async (fileUri: string) => {
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        paddingBottom: insets.bottom,
      }}>
      {/* Conditionally render the download button based on URL type */}
      {isLocalFile ? ( // If URL is a local file URL, show the download button
        <Button
          marginTop={sizes.xs}
          marginLeft={sizes.xs}
          marginRight={sizes.xs}
          style={{
            width: 100,
            alignSelf: locale === 'en' ? 'flex-end' : 'flex-start',
          }}
          color={colors.primary}
          onPress={() => {
            saveFile(url);
          }}>
          <Text color={colors.white}>{t('download')}</Text>
        </Button>
      ) : null}
      <MyPDFReader
        withPinchZoom={false}
        webviewStyle={{backgroundColor: '#1B1B1E'}}
        source={{
          uri: url,
        }}
        style={{marginTop: sizes.xs}}
      />
    </View>
  );
}
