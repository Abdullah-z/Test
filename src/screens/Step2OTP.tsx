import {View, ScrollView, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Block, Button, Input, Text} from '../components';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/core';
import SignupInvestor from './SignUpStep2';
import MekyalLogo from '../components/MekyalLogo';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DisableScreenshot from '../components/DisableScreenshot';

const Step2OTP = ({route}) => {
  let newdata;
  let STORAGE_KEY = '@user_input';
  const {token, setToken} = useData();
  const {setRole} = useData();
  const {setFirstName} = useData();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [loading, setLoading] = useState(false);
  //   const {id, sessionId, month, year} = route.params;
  const commonDataService = new CommonDataService();
  const [OTP, setOTP] = useState();
  const [EOTP, setEOTP] = useState();

  const {SessionId, IdentityNumber, month, year, password, phone, email} =
    route.params;

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, token);

      console.log('Data successfully saved');
    } catch (e) {
      console.log('Failed to save the data to the storage');
    }
  };

  useEffect(() => {
    saveData();
  }, [token]);

  let date = '01-' + month + '-' + year;

  console.log('NEW USER:' + token);

  const handleOtp = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.REGISTER_MOBILE_INVESTOR, {
        IdentityNumber: IdentityNumber,
        SessionId: SessionId,
        Password: password,
        pin: OTP,
        otpEmail: EOTP,
        MobileNumber: phone,
        Email: email,
        DateofBirthHijri: date,
      })

      .then((res) => {
        console.log(res.data);
        setLoading(false);

        res.data.Status === 1
          ? ((newdata = JSON.parse(res.data?.Content)),
            // console.log('parsed data =====>' + newdata?.FirstName),
            setToken(newdata?.Token),
            setFirstName(newdata?.FirstName),
            setRole(newdata?.Role),
            navigation.navigate('Account Created'))
          : Alert.alert(t('Error'), res.data.Message, [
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
                <Text center semibold>
                  {t('SMS_OTP_DETAIL')}
                </Text>
              </View>
              <View>
                <View style={{marginTop: sizes.sm}}>
                  <Input
                    label={t('SMS_OTP')}
                    onChangeText={(value) => setOTP(value)}
                    textAlign="center"
                    maxLength={4}
                    autoFocus
                    keyboardType="decimal-pad"
                    autoCapitalize="none"
                    marginBottom={sizes.sm}
                  />

                  <Input
                    label={t('Email_OTP')}
                    onChangeText={(value) => setEOTP(value)}
                    textAlign="center"
                    maxLength={4}
                    keyboardType="decimal-pad"
                    autoCapitalize="none"
                    marginBottom={sizes.sm}
                  />

                  <View
                    style={{flexDirection: 'row', justifyContent: 'center'}}>
                    {loading === false ? (
                      <>
                        <Button
                          onPress={() => navigation.navigate('SignUpStep2')}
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

export default Step2OTP;
