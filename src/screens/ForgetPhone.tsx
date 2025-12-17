import {View, ScrollView, Alert, StyleSheet} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Block, Button, Input, Text} from '../components';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/core';
import SignupInvestor from './SignUpStep2';
import MekyalLogo from '../components/MekyalLogo';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import DisableScreenshot from '../components/DisableScreenshot';

const ForgetPhone = () => {
  const {token, setToken} = useData();
  const {setRole} = useData();
  const {setFirstName} = useData();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [loading, setLoading] = useState(false);
  const commonDataService = new CommonDataService();
  const [OTP, setOTP] = useState();
  const [Id, setId] = useState();
  const [status, setStatus] = useState(0);
  const [sessionId, setSessionId] = useState();

  const styles = StyleSheet.create({
    borderStyleBase: {
      width: 45,
      height: 45,
      color: colors.text,
      borderColor: colors.text,
    },

    borderStyleHighLighted: {
      borderColor: colors.text,
      color: colors.text,
    },

    underlineStyleBase: {
      width: 45,
      height: 45,
      borderWidth: 1,
      borderColor: colors.text,
      color: colors.text,
    },

    underlineStyleHighLighted: {
      borderColor: colors.text,
      color: colors.text,
    },
  });

  useEffect(() => {
    setSessionId(Math.floor(Math.random() * 10000000000000000));
  }, []);

  const handleForgetPassword = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.FORGET_PASSWORD_VALIDATE_ID, {
        IdNumber: Id,
        SessionId: sessionId,
      })
      .then((res) => {
        setLoading(false);
        res.data.Status === 1
          ? setStatus(1)
          : Alert.alert('Login Error', res.data.Message, [
              {
                text: 'Close',
                style: 'cancel',
              },
            ]);
      });
  };

  const handleOtp = (code) => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.VALIDATE_CUSTOMER_OTP, {
        pin: code ? code : OTP,
        SessionId: sessionId,
      })
      .then((res) => {
        setLoading(false);
        res.data.Status === 1
          ? navigation.navigate('Change Password 2', {Id: Id})
          : Alert.alert('Login Error', res.data.Message, [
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
        <View style={{backgroundColor: colors.background}}>
          <Block safe marginTop={sizes.md}>
            <MekyalLogo />

            {status === 0 ? (
              <Block flex={0} margin={sizes.sm}>
                <Block
                  flex={0}
                  radius={sizes.sm}
                  overflow="hidden"
                  justify="space-evenly"
                  paddingVertical={sizes.sm}>
                  <Text h3 semibold color={colors.heading}>
                    Forget Phone Number
                  </Text>
                  <Text p semibold marginVertical={sizes.sm}>
                    {t('EnterIdProceed')}
                  </Text>

                  <Block>
                    <Input
                      autoCapitalize="none"
                      marginBottom={sizes.m}
                      label={t('IdentityNumber')}
                      keyboardType="number-pad"
                      placeholder={t('IdentityNumber')}
                      onChangeText={(value) => setId(value)}
                    />
                  </Block>

                  {loading === false ? (
                    <Button
                      onPress={() => handleForgetPassword()}
                      width={'50%'}
                      primary
                      marginVertical={sizes.s}
                      marginHorizontal={'25%'}>
                      <Text bold primary color={'#fff'}>
                        {t('Next')}
                      </Text>
                    </Button>
                  ) : (
                    <Loading />
                  )}
                </Block>
              </Block>
            ) : (
              <>
                <View>
                  <Text h4 color={'grey'} align="center">
                    {t('SMS_OTP_Verification')}
                  </Text>
                </View>
                <View style={{marginHorizontal: sizes.sm}}>
                  <Block marginTop={sizes.sm}>
                    <View style={{margin: sizes.sm}}>
                      <Text semibold>{t('SMS_OTP_DETAIL')}</Text>
                    </View>
                    <View>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                        <OTPInputView
                          style={{width: '80%', height: 100}}
                          pinCount={6}
                          autoFocusOnLoad={false}
                          onCodeChanged={(code) => setOTP(code)}
                          onCodeFilled={(code) => {
                            handleOtp(code);
                          }}
                          codeInputFieldStyle={styles.underlineStyleBase}
                          codeInputHighlightStyle={
                            styles.underlineStyleHighLighted
                          }
                        />

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                          }}>
                          {loading === false ? (
                            <>
                              <Button
                                onPress={() => {
                                  setStatus(0);
                                }}
                                width={'30%'}
                                primary
                                marginVertical={sizes.sm}
                                marginHorizontal={sizes.sm}>
                                <Text bold primary color={'#fff'}>
                                  {t('Back')}
                                </Text>
                              </Button>
                              <Button
                                onPress={() =>
                                  navigation.navigate('Change Password 2')
                                }
                                width={'30%'}
                                primary
                                marginVertical={sizes.sm}
                                marginHorizontal={sizes.sm}>
                                <Text bold primary color={'#fff'}>
                                  {t('Verify')}
                                </Text>
                              </Button>
                            </>
                          ) : (
                            <Loading />
                          )}
                        </View>
                        <View>
                          <Button>
                            <Text color={colors.heading}>
                              {t('Resend_SMS_OTP')}
                            </Text>
                          </Button>
                        </View>
                      </View>
                    </View>
                  </Block>
                </View>
              </>
            )}
          </Block>
        </View>
      </ScrollView>
    </>
  );
};

export default ForgetPhone;
