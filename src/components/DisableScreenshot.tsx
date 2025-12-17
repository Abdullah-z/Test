import {View, Text} from 'react-native';
import React from 'react';
import * as ScreenCapture from 'expo-screen-capture';
import {useIsFocused} from '@react-navigation/native';

export default function DisableScreenshot() {
  const isFocused = useIsFocused();

  // const activate = async () => {
  //   await ScreenCapture.preventScreenCaptureAsync();
  // };

  // const deactivate = async () => {
  //   await ScreenCapture.allowScreenCaptureAsync();
  // };

  // if (isFocused) {
  //   activate();
  // } else {
  //   deactivate();
  // }

  return <></>;
}
