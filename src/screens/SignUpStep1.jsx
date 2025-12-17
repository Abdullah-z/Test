import React, {useCallback, useEffect, useState} from 'react';
import {Alert, Linking, Platform, View} from 'react-native';
import {useData, useTheme, useTranslation} from '../hooks/';
import * as regex from '../constants/regex';
import {Block, Button, Input, Image, Text, Checkbox} from '../components/';
import {ScrollView} from 'react-native-gesture-handler';
import MekyalLogo from '../components/MekyalLogo';
import {color} from 'react-native-reanimated';
import 'hijri-date';
import Footer from '../components/Footer';
import {useNavigation} from '@react-navigation/core';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import {parse} from 'react-native-svg';
import {stringify} from 'query-string';

const SignUpStep1 = () => {
  const commonDataService = new CommonDataService();
  const navigate = useNavigation();
  const {isDark} = useData();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {locale, setLocale} = useTranslation();
  const {assets, colors, gradients, sizes} = useTheme();
  const [id, setId] = useState();
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const today = new HijriDate();
  console.log(today._year);

  const fff = JSON.stringify(id);
  console.log(id?.length);

  const [sessionId, setSessionId] = useState();

  const [loading, setLoading] = useState();

  useEffect(() => {
    setSessionId(Math.floor(Math.random() * 10000000000000000));
  }, []);

  const handleSignUp = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.VERIFY_INVESTOR_IDENTITY, {
        IdentityNumber: id,
        SessionId: sessionId,
      })
      .then((res) => {
        setLoading(false);
        res.data.Status === 1
          ? navigation.navigate('Step1OTP', {
              id: id,
              sessionId: sessionId,
              month: month,
              year: year,
            })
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
        <Block safe marginTop={sizes.md}>
          <Block>
            <MekyalLogo />

            <Block margin={sizes.sm}>
              <Text h3 semibold color={colors.heading} marginBottom={sizes.sm}>
                {t('SignUp')}
              </Text>
              <Input
                maxLength={10}
                autoCapitalize="none"
                marginBottom={sizes.m}
                label={t('IdentityNumber')}
                keyboardType="decimal-pad"
                placeholder={t('Please_enter_ID')}
                onChangeText={(value) => setId(value)}
              />
              <Text bold>{t('DOB_H')}</Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: sizes.xs,
                }}>
                <View style={{width: '35%'}}>
                  <Input
                    maxLength={2}
                    // danger={month <= 0 || month > 12}
                    keyboardType="decimal-pad"
                    // defaultValue={kyc.dob}
                    autoCapitalize="none"
                    marginBottom={sizes.sm}
                    //   label='Month'
                    placeholder={t('Month')}
                    onChangeText={(value) => setMonth(value)}
                  />
                </View>
                <View
                  style={{
                    width: '5%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text>-</Text>
                </View>
                <View style={{width: '60%'}}>
                  <Input
                    maxLength={4}
                    keyboardType="decimal-pad"
                    danger={year > today.year}
                    // defaultValue={kyc.dob}
                    autoCapitalize="none"
                    marginBottom={sizes.sm}
                    //   label='Year'
                    placeholder={t('Year')}
                    onChangeText={(value) => setYear(value)}
                  />
                </View>
              </View>
              <Block alignItems="center">
                {loading ? (
                  <Loading />
                ) : (
                  <Button
                    disabled={id?.length < 10}
                    radius={100}
                    width={'30%'}
                    primary
                    onPress={() =>
                      parseInt(year) > today._year ||
                      parseInt(month) > 12 ||
                      parseInt(month) < 1
                        ? Alert.alert(
                            'Login Error',
                            'Please Enter Valid Date',
                            [
                              {
                                text: 'Close',
                                style: 'cancel',
                              },
                            ],
                          )
                        : handleSignUp()
                    }>
                    <Text color={colors.white}>{t('Next')}</Text>
                  </Button>
                )}
              </Block>
            </Block>
          </Block>
        </Block>
        <View style={{marginTop: 50}}>
          <View
            style={{
              width: '100%',
              position: 'absolute',
              bottom: 0,
            }}>
            <Footer />
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default SignUpStep1;
