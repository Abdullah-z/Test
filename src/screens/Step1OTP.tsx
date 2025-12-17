import {View, ScrollView, Alert, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {useTheme, useTranslation} from '../hooks/';
import {Block, Button, Input, Text} from '../components';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/core';
import SignupInvestor from './SignUpStep2';
import MekyalLogo from '../components/MekyalLogo';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import DisableScreenshot from '../components/DisableScreenshot';

const Step1OTP = ({route}) => {
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const {id, sessionId, month, year} = route.params;
  const commonDataService = new CommonDataService();
  const [OTP, setOTP] = useState();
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

  const handleOtp = (code) => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.VERIFY_INVESTOR_IDENTITY_OTP, {
        IdentityNumber: id,
        SessionId: sessionId,
        month: month,
        year: year,
        otp: code ? code : OTP,
      })
      .then((res) => {
        setLoading(false);
        res.data.Status === 1
          ? navigation.navigate('SignUpStep2', {
              sessionId: sessionId,
              IdentityNumber: id,
              month: month,
              year: year,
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

      <ScrollView
        contentContainerStyle={{
          justifyContent: 'center',
          alignItems: 'center',
          flexGrow: 1,
        }}>
        <View style={{backgroundColor: colors.background}}>
          <View>
            <Text h4 color={'grey'} align="center">
              {t('SMS_OTP_Verification')}
            </Text>
          </View>
          <View style={{flex: 0.2, marginHorizontal: sizes.sm}}>
            <Block marginTop={sizes.sm}>
              <View style={{margin: sizes.sm}}>
                <Text semibold center>
                  {t('SignupOTP1Message')}
                </Text>
              </View>
              <View>
                <View
                  style={{
                    marginTop: sizes.sm,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <OTPInputView
                    style={{width: '80%', height: 100}}
                    pinCount={4}
                    autoFocusOnLoad={false}
                    codeInputFieldStyle={styles.underlineStyleBase}
                    codeInputHighlightStyle={styles.underlineStyleHighLighted}
                    onCodeChanged={(code) => setOTP(code)}
                    onCodeFilled={(code) => {
                      handleOtp(code);
                    }}
                  />

                  <View
                    style={{flexDirection: 'row', justifyContent: 'center'}}>
                    {loading === false ? (
                      <>
                        <Button
                          onPress={() => navigation.navigate('Sign Up 1')}
                          radius={100}
                          width={'30%'}
                          primary
                          marginVertical={sizes.sm}
                          marginHorizontal={sizes.sm}>
                          <Text
                            bold
                            primary
                            transform="uppercase"
                            color={'#fff'}>
                            {t('Back')}
                          </Text>
                        </Button>
                        <Button
                          radius={100}
                          width={'30%'}
                          primary
                          marginVertical={sizes.sm}
                          marginHorizontal={sizes.sm}
                          onPress={() => {
                            //   navigation.navigate('Sign Up As Investor');
                            handleOtp();
                          }}>
                          <Text
                            bold
                            primary
                            transform="uppercase"
                            color={'#fff'}>
                            {t('Verify')}
                          </Text>
                        </Button>
                      </>
                    ) : (
                      <Loading />
                    )}
                  </View>
                  {/* <View>
                  <Button>
                    <Text color={colors.heading}>{t('Resend_SMS_OTP')}</Text>
                  </Button>
                </View> */}
                </View>
              </View>
            </Block>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default Step1OTP;
