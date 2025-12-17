import {
  View,
  ScrollView,
  Alert,
  StyleSheet,
  Pressable,
  Image,
  ImageBackground,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Block, Button, Text} from '../components';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/core';
import SignupInvestor from './SignUpStep2';
import MekyalLogo from '../components/MekyalLogo';
import {Ionicons} from '@expo/vector-icons';
import CommonDataService, {
  customConfirmationWithTitle,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import Footer from '../components/Footer';
import DisableScreenshot from '../components/DisableScreenshot';
import {Formik} from 'formik';
import * as yup from 'yup';
import {TextInput} from 'react-native-gesture-handler';
import {LinearGradient} from 'expo-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const ForgetPassword = () => {
  const {token, setToken} = useData();
  const {setRole, isDark, handleIsDark} = useData();
  const {setFirstName} = useData();
  const navigation = useNavigation();
  const {t} = useTranslation();

  const {locale, setLocale} = useTranslation();
  const {colors, assets, sizes} = useTheme();
  const [loading, setLoading] = useState(false);
  const commonDataService = new CommonDataService();
  const [OTP, setOTP] = useState('');
  const [Id, setId] = useState('');
  const [status, setStatus] = useState(0);
  const [msg, setMsg] = useState('');
  const [sessionId, setSessionId] = useState();

  const insets = useSafeAreaInsets();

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

  const validationSchema = () => {
    return yup.object().shape({
      nin: yup.string().email().required('Invalid Email'),
    });
  };

  const handleFormSubmit = (values) => {
    submit();
  };

  useEffect(() => {
    setSessionId(Math.floor(Math.random() * 10000000000000000));
  }, []);

  const submit = () => {
    setLoading(true);
    let dataSet = [Id, 'https://ashmore.sa/auth/set-password', '', ''];
    commonDataService.postRequestServiceId('5', JSON.stringify(dataSet)).then(
      (res: any) => {
        if (res && res.data && res.data.status) {
          setLoading(false);
          setMsg(locale === 'ar' ? res.data.msg_ar : res.data.msg);
          setStatus(1);
        } else {
          setLoading(false);
          customConfirmationWithTitle(
            t,
            '',
            locale === 'ar' ? res.data.msg_ar : res.data.msg,
            true,
            () => {},
          );
        }
      },
      (error) => {
        setLoading(false);
      },
    );
  };
  const handleLanguageButton = (lang) => {
    setLocale(lang);
  };

  return (
    <ImageBackground
      source={require('../assets/images/ashmore_Wallpaper.png')}
      resizeMode="cover"
      style={{
        height: '100%',
      }}>
      {/* <StatusBar backgroundColor={colors.background} barStyle="dark-content" /> */}
      {/* <DisableScreenshot /> */}
      <>
        <ScrollView>
          <View>
            <Block safe paddingTop={sizes.l}>
              <View style={{marginBottom: sizes.md}}>
                <View>
                  <Pressable onPress={() => navigation.goBack()}>
                    <Block
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        alignItems: 'center',
                      }}>
                      {/* <Icon
                        as={
                          <Ionicons
                            name={
                              locale === 'ar'
                                ? 'chevron-forward-outline'
                                : 'chevron-back-outline'
                            }
                          />
                        }
                        color={colors.primary}
                        size="xl"
                      /> */}

                      <Ionicons
                        name={
                          locale === 'ar'
                            ? 'chevron-forward-outline'
                            : 'chevron-back-outline'
                        }
                        size={24}
                        color={colors.primary}
                      />

                      <Text p primary>
                        {t('Back')}
                      </Text>
                    </Block>
                  </Pressable>
                </View>
              </View>

              <View
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                  alignItems: 'center',

                  marginHorizontal: sizes.sm,
                }}>
                <View style={{width: '50%'}}>
                  <MekyalLogo width={180} height={60} signin={true} />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: locale === 'ar' ? 'flex-start' : 'flex-end',
                    width: '50%',
                  }}>
                  <Pressable
                    onPress={() =>
                      isDark ? handleIsDark(false) : handleIsDark(true)
                    }>
                    {/* <Icon
                      mr={2}
                      as={Ionicons}
                      name={!isDark ? 'moon' : 'sunny'}
                      size="6"
                      color={isDark ? colors.white : colors.buttonColor}
                    /> */}
                    <Ionicons
                      mr={2}
                      name={!isDark ? 'moon' : 'sunny'}
                      size={24}
                      color={isDark ? colors.white : colors.buttonColor}
                    />
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      locale === 'ar' ? setLocale('en') : setLocale('ar')
                    }>
                    <Text
                      p
                      semibold
                      color={isDark ? colors.white : colors.buttonColor}>
                      {locale === 'ar' ? 'English' : 'العربية'}
                    </Text>
                  </Pressable>
                </View>
              </View>

              {status === 0 ? (
                <Block
                  margin={sizes.sm}
                  overflow="hidden"
                  color={colors.white}
                  style={{
                    borderRadius: 0,
                  }}
                  marginHorizontal={sizes.sm}>
                  <Formik
                    enableReinitialize={true}
                    initialValues={{
                      nin: '',
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleFormSubmit}>
                    {({
                      handleChange,
                      handleSubmit,
                      values,
                      errors,
                      touched,
                      setFieldValue,
                    }) => (
                      <Block
                        flex={0}
                        radius={sizes.sm}
                        overflow="hidden"
                        justify="space-evenly"
                        paddingVertical={sizes.sm}
                        marginHorizontal={sizes.sm}>
                        <Text h4 semibold color={colors.primary}>
                          {t('Forget_Password')}
                        </Text>
                        <Text semibold marginVertical={5} primary>
                          {t('password_recovery_sub')}
                        </Text>

                        <Block marginVertical={sizes.sm}>
                          <Text color={colors.primary} semibold>
                            {t('email')}
                          </Text>
                          {/* <Input
                            //label={t('email')}
                            placeholder="xyz@domain.com"
                            keyboardType="email-address"
                            style={{
                              backgroundColor: '#fff',
                              borderColor: '#dedede',
                              borderWidth: 1,
                              borderRadius: 5,
                            }}
                            onChangeText={(value) => (
                              setId(value), setFieldValue('nin', value)
                            )}
                          /> */}

                          <TextInput
                            style={{
                              borderColor: '#dedede',
                              borderWidth: 1,
                              height: 40,
                              paddingHorizontal: 8,
                            }}
                            placeholderTextColor="#999"
                            placeholder="xyz@domain.com"
                            keyboardType="email-address"
                            onChangeText={(value) => (
                              setId(value), setFieldValue('nin', value)
                            )}></TextInput>

                          {touched.nin && errors.nin && (
                            <Text color={colors.danger}>
                              {t('email_pattren_error')}
                            </Text>
                          )}
                        </Block>

                        <Block
                          style={{
                            flexDirection:
                              locale == 'ar' ? 'row-reverse' : 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                          justify="space-between">
                          <Button
                            onPress={() => navigation.goBack()}
                            width={'48%'}
                            style={{backgroundColor: '#d6dfe6'}}
                            color={'#ddd'}>
                            <Text bold primary color={'#444'}>
                              {t('back')}
                            </Text>
                          </Button>
                          <Button
                            onPress={() => handleSubmit()}
                            disabled={!Id}
                            width={'48%'}
                            color={colors.buttonColor}>
                            <Text bold primary color={'#fff'}>
                              {t('submit')}
                            </Text>
                          </Button>
                        </Block>
                      </Block>
                    )}
                  </Formik>
                </Block>
              ) : (
                <>
                  <View>
                    <Text h5 color={'grey'} align="center">
                      {msg}
                    </Text>
                    <Button
                      onPress={() => navigation.goBack()}
                      marginTop={20}
                      width={'50%'}
                      primary
                      marginVertical={sizes.s}
                      marginHorizontal={'25%'}>
                      <Text bold primary color={'#fff'}>
                        {t('ok')}
                      </Text>
                    </Button>
                  </View>
                </>
              )}
            </Block>
          </View>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Footer />
            {/* <View style={{width: '95%', marginTop: 40, justifyContent:'center'}}><Text center size={sizes.sm}>{t('licence')} {t('licence2')}<Text bold onPress={()=> electronicReport()}>{t('electronic')}</Text><Text>{t('and')}</Text><Text bold onPress={()=> privacyPolicy()}>{t('privacy')}</Text></Text></View> */}
          </View>
        </ScrollView>
        <View style={{flex: 1}}>
          <LinearGradient
            colors={['#0F1829', '#1b3360', '#1a82a5']}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              paddingTop: 15,
              paddingBottom: insets.bottom,
              alignItems: 'center',
            }}>
            <Text
              white
              style={{
                fontSize: 14,
              }}>
              Ashmore Investment Saudi Arabia© 2025
            </Text>
            <Text
              white
              style={{
                fontSize: 14,
              }}>
              {t('partOf')}{' '}
              <Text
                white
                onPress={() => Linking.openURL('https://www.ashmoregroup.com')}
                style={{
                  fontSize: 14,
                  textDecorationLine: 'underline',
                }}>
                {t('ashmoreGroup')}
              </Text>
            </Text>
          </LinearGradient>
        </View>
        {loading ? <Loading /> : <></>}
      </>
    </ImageBackground>
  );
};

export default ForgetPassword;
