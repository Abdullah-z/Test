import {View, Text, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import {Button} from '../components';

const Fingerprint = () => {
  const [isSupported, setIsSupported] = useState(false);
 
  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsSupported(compatible);
    })();
  });

  const fallBacktoDefaultAuth = () => {
   
  };

  const alertComponent = (title, mess, btnTxt, btnFunc) => {
    return Alert.alert(title, mess, [
      {
        text: btnTxt,
        onPress: btnFunc,
      },
    ]);
  };

  const TwoButtonAlert = () =>
    Alert.alert('Success', 'Welcome to App', [
      {
        text: 'Back',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Ok',
        onPress: () => console.log('Ok Pressed'),
      },
    ]);

  const handleBiometricAuth = async () => {
    const isBiometricAvailable = await LocalAuthentication.hasHardwareAsync();
    if (!isBiometricAvailable)
      return alertComponent(
        'Enter Password',
        'Biometric Not Supported',
        'Ok',
        () => fallBacktoDefaultAuth(),
      );

    let supportedBiometrics;
    if (isBiometricAvailable)
      supportedBiometrics =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

    const savedBiometrics = await LocalAuthentication.isEnrolledAsync();
    if (!savedBiometrics)
      return alertComponent(
        'Biometric not recorded',
        'Login with password',
        'ok',
        () => fallBacktoDefaultAuth(),
      );

    const biometricAuth = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Login with Biometrics',
      cancelLabel: 'Cancel',
      disableDeviceFallback: true,
    });

   

    if (biometricAuth.success) {
      TwoButtonAlert();
    } else {
      fallBacktoDefaultAuth();
    }

  };

  useEffect(() => {
    handleBiometricAuth();
  });

  return (
    <View style={{marginTop: 50}}>
      <Text>{isSupported === true ? 'Supported' : 'Not Supported'}</Text>
      <Button onPress={handleBiometricAuth}>
        <Text>Login</Text>
      </Button>
    </View>
  );
};

export default Fingerprint;
