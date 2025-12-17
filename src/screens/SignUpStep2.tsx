import React, {useCallback, useEffect, useState} from 'react';
import {Alert, Linking, Platform, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import {useData, useTheme, useTranslation} from '../hooks';
import * as regex from '../constants/regex';
import {Block, Input, Image, Text, Checkbox, Button} from '../components';
import {ScrollView} from 'react-native-gesture-handler';
import MekyalLogo from '../components/MekyalLogo';
import {color} from 'react-native-reanimated';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import DisableScreenshot from '../components/DisableScreenshot';

const isAndroid = Platform.OS === 'android';

const SignUpStep2 = ({route}) => {
  const commonDataService = new CommonDataService();
  const navigate = useNavigation();
  const {isDark} = useData();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {locale, setLocale} = useTranslation();
  const {sessionId, IdentityNumber, month, year} = route.params;
  const {assets, colors, gradients, sizes} = useTheme();
  const [email, setEmail] = useState();
  const [phone, setPhone] = useState();
  const [password, setPassword] = useState();
  const [password2, setPassword2] = useState();
  const [loading, setLoading] = useState(false);
  const reg = /^(9665)(5|0|3|6|4|9|1|8|7)([0-9]{7})$/;

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      );
  };

  console.log('phone' + phone);

  const handleLanguageButton = () => {
    locale === 'en' ? setLocale('ar') : setLocale('en');
  };
  console.log('sessionId' + sessionId);
  console.log('phone:' + phone);
  console.log('email:' + email);

  function checkPassword(str) {
    var re = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,15}$/;
    return re.test(str);
  }

  console.log(reg.test(phone));

  const handleSignUp2 = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.VERIFY_INVESTOR_EMAIL, {
        SessionId: sessionId,
        mobileNumber: phone,
        email: email,
      })
      .then((res) => {
        setLoading(false);
        res.data.Status === 1
          ? navigation.navigate('Step2OTP', {
              SessionId: sessionId,
              mobileNumber: phone,
              email: email,
              IdentityNumber: IdentityNumber,
              password: password,
              phone: phone,
              month: month,
              year: year,
              email: email,
            })
          : Alert.alert('Error', res.data.Message, [
              {
                text: 'Close',
                style: 'cancel',
              },
            ]);
      });
  };

  return (
    <>
      <DisableScreenshot />
      <ScrollView>
        <Block marginTop={sizes.md}>
          <Block>
            <MekyalLogo />

            <Block>
              <Block margin={sizes.sm}>
                <Block
                  flex={0}
                  radius={sizes.sm}
                  overflow="hidden"
                  justify="space-evenly"
                  paddingVertical={sizes.sm}>
                  <Text h4 semibold color={colors.heading}>
                    {t('SignUp')}
                  </Text>

                  <Block marginHorizontal={sizes.sm}>
                    <Input
                      danger={
                        email ? (validateEmail(email) ? false : true) : false
                      }
                      autoCapitalize="none"
                      marginVertical={sizes.m}
                      onChangeText={(value) => setEmail(value)}
                      keyboardType="email-address"
                      placeholder={t('EmailAddress')}
                      label={t('EmailAddress')}
                    />
                    <Input
                      danger={phone ? (reg.test(phone) ? false : true) : false}
                      label={t('Phone_Number')}
                      autoCapitalize="none"
                      onChangeText={(value) => setPhone(value)}
                      keyboardType="phone-pad"
                      placeholder={t('Phone_Number')}
                    />
                    <Text
                      size={12}
                      color={colors.heading}
                      marginBottom={sizes.sm}>
                      {t('Phone_No_Text')}
                    </Text>
                    <Input
                      marginBottom={sizes.sm}
                      secureTextEntry
                      autoCapitalize="none"
                      label={t('Password')}
                      onChangeText={(value) => setPassword(value)}
                      placeholder={t('Password')}
                    />
                    <Input
                      secureTextEntry
                      autoCapitalize="none"
                      label={t('Confirm_Password')}
                      onChangeText={(value) => setPassword2(value)}
                      placeholder={t('Confirm_Password')}
                    />
                    <Text
                      size={12}
                      color={colors.heading}
                      marginBottom={sizes.sm}>
                      {t('Password_Strength')}
                    </Text>
                  </Block>

                  {loading ? (
                    <Loading />
                  ) : (
                    <Button
                      rounded
                      radius={100}
                      disabled={
                        reg.test(phone) && validateEmail(email) ? false : true
                      }
                      width={'50%'}
                      color={colors.primary}
                      marginVertical={sizes.s}
                      marginHorizontal={'25%'}
                      onPress={() =>
                        checkPassword(password)
                          ? password === password2
                            ? handleSignUp2()
                            : Alert.alert('Error', 'Passwords do not match', [
                                {
                                  text: 'Close',
                                  style: 'cancel',
                                },
                              ])
                          : Alert.alert(
                              'Error',
                              'Password must contain minimum 8 characters, and atleast one upper case letter and number ',
                              [
                                {
                                  text: 'Close',
                                  style: 'cancel',
                                },
                              ],
                            )
                      }>
                      <Text bold primary transform="uppercase" color={'#fff'}>
                        {t('SignUp')}
                      </Text>
                    </Button>
                  )}

                  <Block marginVertical={sizes.sm}>
                    <Text center>
                      {t('Alreadyregistered')}{' '}
                      <Text
                        color={colors.heading}
                        semibold
                        onPress={() => {
                          navigation.navigate('Sign In');
                        }}>
                        {t('Sign_In')}
                      </Text>
                    </Text>
                    <Text
                      center
                      semibold
                      color={colors.heading}
                      onPress={() => handleLanguageButton()}>
                      {locale === 'ar' ? 'English' : 'عربي'}
                    </Text>
                  </Block>
                </Block>
              </Block>
            </Block>
          </Block>
        </Block>
      </ScrollView>
    </>
  );
};

export default SignUpStep2;
