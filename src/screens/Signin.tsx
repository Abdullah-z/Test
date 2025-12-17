import React, {useCallback, useState, useEffect} from 'react';
import {
  Linking,
  Platform,
  View,
  StatusBar,
  Alert,
  StyleSheet,
  BackHandler,
  Image,
  ImageBackground,
  Pressable,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import OTPInputView from '@twotalltotems/react-native-otp-input';

import {useData, useTheme, useTranslation} from '../hooks/';
import {Block, Button, Text} from '../components/';
import {ScrollView, TextInput} from 'react-native-gesture-handler';
import MekyalLogo from '../components/MekyalLogo';
import Footer from '../components/Footer';
import * as yup from 'yup';
import CommonDataService, {
  decryptData,
  getUserDetail,
  REACT_APP_API_URL,
  USERDATA_KEY,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import uuid from 'react-native-uuid';
import Loading from '../components/Loading';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Ionicons} from '@expo/vector-icons';
import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

import {StorageAccessFramework} from 'expo-file-system';
import {useFocusEffect} from '@react-navigation/native';
import {useCountdown} from 'react-native-countdown-circle-timer';
import * as App from 'expo-application';
import * as FileSystem from 'expo-file-system';
//import * as Linking from 'expo-linking';
import Constants from 'expo-constants';

import jsSHA from 'jssha';
import {Value} from 'react-native-reanimated';
import DisableScreenshot from '../components/DisableScreenshot';
import {encryptData} from '../components/encryption';
import {Formik} from 'formik';
import Checkbox from 'expo-checkbox';
import {LinearGradient} from 'expo-linear-gradient';
import {useFonts} from 'expo-font';
import SaudiSymbol from '../components/SaudiSymbol';
import HeadingComponent from '../components/HeadingComponent';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import {OtpInput} from 'react-native-otp-entry';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';

const isAndroid = Platform.OS === 'android';
const commonDataService = new CommonDataService();

interface IRegistration {
  id: string;
  password: string;
}
interface IRegistrationValidation {
  id: boolean;
  password: boolean;
}

const Signin = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [status, setStatus] = useState('0');

  const [ID, setID] = useState('');
  const [password, setPassword] = useState('');
  const [OTP, setOTP] = useState('');
  const {token, setToken, isDark, handleIsDark} = useData();
  const {role, setRole} = useData();
  const {firstName, setFirstName} = useData();
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(uuid.v4());
  const {colors, assets, fonts, sizes} = useTheme();
  const {id, setId} = useData();
  const [countdown, setCountdown] = useState(true);
  const {DBID, setDBID} = useData();
  const {isBioAct, setIsBioAct, setCr_Id} = useData(); // CR_ID contains all data of responce

  const [BIOOTP, setBIOOTP] = useState(false);
  const [pushToken, setPushToken] = useState('');
  const [userAccountStatus, setUserAccountStatus] = useState();
  const {pushNotifToken, setPushNotifToken} = useData();
  const [termsUrl, setTermUrl] = useState('');
  const [show, setShow] = useState(false);
  const {locale, setLocale} = useTranslation();
  const [userModel, setUserModel] = useState<any>();
  const [counterKey, setCounterKey] = useState(0);
  const [bioCheckbox, setBioCheckbox] = useState(false);
  const [bioToken, setBioToken] = useState();

  let DBID_KEY = 'DBID_KEY';
  let BIO_KEY = 'biokey';
  const [isSupported, setIsSupported] = useState(false);
  const [userBioID, setUserBioID] = useState();
  const [userBioID_For_Login, setUserBioID_For_Login] = useState();

  const [userData, setUserData] = useState();

  // let a = encryptData("ad")
  // console.log('A:' + decryptData(a));

  // console.log('ubi:' + decryptData(JSON.parse(userBioID)));

  const TwoButtonAlert = () => {
    console.log('entered');
    isBioAct === 'true' ? handleBioSignin() : setStatus('3');
  };

  const [fontsLoaded] = useFonts({
    MyPTSerif: require('../assets/fonts/PTSerif-Regular.ttf'),
  });

  const getAPIToken = async () => {
    let token;

    setLoading(true); // Set appLoading to true before starting the fetch

    commonDataService.fetchToken().then(
      async (res) => {
        await AsyncStorage.setItem('appToken', res.data);
        setBioToken(res.data);
        setLoading(false); // Set appLoading to false after successful fetch
      },
      (error) => {
        console.log('token error:');
        console.log(error);
        setLoading(false); // Set appLoading to false if there is an error
      },
    );
  };

  const validationSchema = () => {
    return yup.object().shape({
      nin: yup.string().email().required('Invalid Email'),
      password: yup.string().required('Phone Number required'),
    });
  };
  const handleFormSubmit = (values) => {
    handleSignin();
  };

  const handleFormSubmitBio = (values) => {
    handleBiometricSetup();
  };

  useEffect(() => {
    getAPIToken();
  }, []);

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
      promptMessage: t('SetupBiometrics'),
      cancelLabel: t('Cancel'),
      disableDeviceFallback: true,
    });

    if (biometricAuth.success) {
      TwoButtonAlert();
    } else {
      fallBacktoDefaultAuth();
    }
    // console.log({isBiometricAvailable});
    // console.log({supportedBiometrics});
    // console.log({savedBiometrics});
    // console.log({biometricAuth});
  };

  const fallBacktoDefaultAuth = () => {
    console.log('');
  };

  const alertComponent = (title, mess, btnTxt, btnFunc) => {
    return Alert.alert(title, mess, [
      {
        text: btnTxt,
        onPress: btnFunc,
      },
    ]);
  };

  useEffect(() => {
    if (locale !== 'en' && locale !== 'ar') {
      setLocale('en');
    }
  }, []);

  const handleSavePushNotification = () => {
    commonDataService
      .executeApiCall(SERVICE_ROUTE.SAVE_PUSH_NOTIFICATION, {
        PN_Token: pushNotifToken,
        Device_Id: '',
        Device_OS: Platform.OS,
        User_Id: '',
      })
      .then((res) => {
        res.data.Status === 1 ? console.log('ok') : console.log('failed');
      });
  };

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

  const handleSignin = () => {
    setLoading(true);
    const shaObj = new jsSHA('SHA-512', 'TEXT', {encoding: 'UTF8'});
    shaObj.update(password);

    commonDataService.login(ID, password, sessionId).then(
      async (res) => {
        setCr_Id(res?.data);
        //
        let user = res.data;

        console.log(user);
        console.log('CRM STATUS:' + user.crm_status);

        if (
          user.crm_status == 1 ||
          user.crm_status == 2 ||
          user.crm_status == 9 ||
          user.crm_status == 20 ||
          user.crm_status == 30 ||
          user.crm_status == 13 ||
          user.crm_status == 26 ||
          user.crm_status == 25 ||
          user.crm_status == 32 ||
          user.crm_status == 19 ||
          user.crm_status == 21 ||
          user.crm_status == 22 ||
          user.crm_status == 23
        ) {
          if (
            user &&
            user.status &&
            user.systemConfig &&
            user.systemConfig.otp_enabled === 1
          ) {
            let otp_response = user.OTPRespose;
            setUserModel(user);
            if (otp_response.status) {
              setCounterKey((pKey) => pKey + 1);
              setStatus('1');
              setLoading(false);
            } else {
              setLoading(false);
              alert(t('otp_locked'));
            }
          } else if (
            user &&
            user?.status &&
            user?.systemConfig &&
            user?.systemConfig.otp_enabled === 0
          ) {
            setStatus('0'),
              setFirstName(user?.name),
              setToken(user?.sso_token),
              setRole(user?.role),
              // setId(newdata.IdentityNumber),
              setDBID(user?.user_id),
              setPassword(''),
              setID('');
            await AsyncStorage.setItem(
              'USER_ID_KEY',
              JSON.stringify(res?.data?.user_id),
            );
            await AsyncStorage.setItem(USERDATA_KEY, JSON.stringify(user));

            navigation.navigate('Home', {Id: user?.user_id});
            setLoading(false);
          } else {
            setLoading(false);
            alert(user.msg);
            //setStatus('1');
          }
        } else {
          setLoading(false);
          if (user.crm_status == 0 && user.crm_name == null) {
            alert(user.msg);
          } else {
            alert(t('kyc_Status_Not_Completed_Error'));
          }
        }
      },
      (error) => {
        setLoading(false);
      },
    );
  };

  const handleBioSignin = () => {
    setLoading(true);

    let dataSet = [
      JSON.parse(decryptData(JSON.parse(userBioID_For_Login))),
      sessionId,
    ];

    commonDataService.postRequestServiceId('60', JSON.stringify(dataSet)).then(
      async (res) => {
        res.data.status
          ? commonDataService
              .login(res.data.email, res.data.password, sessionId)
              .then(
                async (res) => {
                  // console.log(JSON.stringify(res.data));
                  setLoading(false);
                  let user = res?.data;

                  if (
                    user?.crm_status == 1 ||
                    user.crm_status == 2 ||
                    user.crm_status == 9 ||
                    user.crm_status == 20 ||
                    user.crm_status == 30 ||
                    user.crm_status == 13 ||
                    user.crm_status == 26 ||
                    user.crm_status == 25 ||
                    user.crm_status == 32 ||
                    user.crm_status == 19 ||
                    user.crm_status == 21 ||
                    user.crm_status == 22 ||
                    user.crm_status == 23
                  ) {
                    if (
                      user &&
                      user.status &&
                      user.systemConfig &&
                      user.systemConfig.otp_enabled === 1
                    ) {
                      let otp_response = user.OTPRespose;
                      setUserModel(user);
                      if (otp_response.status) {
                        setCounterKey((pKey) => pKey + 1);
                        setStatus('1');
                      } else {
                        alert(t('otp_locked'));
                      }
                    } else if (
                      user &&
                      user.status &&
                      user.systemConfig &&
                      user.systemConfig.otp_enabled === 0
                    ) {
                      setStatus('0'),
                        setFirstName(user.name),
                        setToken(user.sso_token),
                        setRole(user.role),
                        // setId(newdata.IdentityNumber),
                        setDBID(user.user_id),
                        setID(''),
                        setPassword(''),
                        await AsyncStorage.setItem(
                          USERDATA_KEY,
                          JSON.stringify(user),
                        );
                      await AsyncStorage.setItem(
                        'BIO_SETUP_USER_ID_KEY',
                        JSON.stringify(user.user_id),
                      );
                      navigation.navigate('Home', {Id: user.user_id});
                    } else {
                      alert(user.msg);
                      //setStatus('1');
                    }
                  } else {
                    setLoading(false);
                    if (user.crm_status == 0 && user.crm_name == null) {
                      alert(user.msg);
                    } else {
                      alert(t('kyc_Status_Not_Completed_Error'));
                    }
                  }
                },
                (error) => {
                  setLoading(false);
                },
              )
          : console.log('error' + JSON.stringify(res));
      },
      (error) => {
        setLoading(false);
      },
    );
  };

  const handleBiometricSetup = () => {
    setLoading(true);
    const shaObj = new jsSHA('SHA-512', 'TEXT', {encoding: 'UTF8'});
    shaObj.update(password);

    commonDataService.login(ID, password, sessionId).then(
      async (res) => {
        // console.log('-------->:' + JSON.stringify(res.data.user_id));
        await AsyncStorage.setItem(
          'USER_ID_KEY',
          JSON.stringify(res.data.user_id),
        );
        await AsyncStorage.setItem('biokey', 'true');

        setLoading(false);
        let user = res.data;

        if (
          user.crm_status == 1 ||
          user.crm_status == 2 ||
          user.crm_status == 9 ||
          user.crm_status == 20 ||
          user.crm_status == 30 ||
          user.crm_status == 13 ||
          user.crm_status == 26 ||
          user.crm_status == 25 ||
          user.crm_status == 32 ||
          user.crm_status == 19 ||
          user.crm_status == 21 ||
          user.crm_status == 22 ||
          user.crm_status == 23
        ) {
          if (
            user &&
            user.status &&
            user.systemConfig &&
            user.systemConfig.otp_enabled === 1
          ) {
            let otp_response = user.OTPRespose;
            setUserModel(user);
            if (otp_response.status) {
              setCounterKey((pKey) => pKey + 1);
              setStatus('1');
            } else {
              alert(t('otp_locked'));
            }
          } else if (
            user &&
            user.status &&
            user.systemConfig &&
            user.systemConfig.otp_enabled === 0
          ) {
            setStatus(0),
              setFirstName(user.name),
              setToken(user.sso_token),
              setRole(user.role),
              setDBID(user.user_id),
              setID(''),
              setPassword(''),
              await AsyncStorage.setItem(USERDATA_KEY, JSON.stringify(user));
            await AsyncStorage.setItem(
              'BIO_SETUP_USER_ID_KEY',
              JSON.stringify(user.user_id),
            );
            navigation.navigate('Home', {Id: user.user_id});
          } else {
            alert(user.msg);
            //setStatus('1');
          }
        } else {
          setLoading(false);
          if (user.crm_status == 0 && user.crm_name == null) {
            alert(user.msg);
          } else {
            alert(t('kyc_Status_Not_Completed_Error'));
          }
        }
      },
      (error) => {
        setLoading(false);
        console.log(error);
      },
    );
  };

  const verifyOTP = (code) => {
    let that = this;

    if (code === '') {
      alert(t('otp_required'));
      return;
    }
    let user = userModel;
    setLoading(true);
    commonDataService
      .verifyOTP(decryptData(user.user_id), sessionId.toString(), code, '', '3')
      .then(
        async (res) => {
          setLoading(false);
          if (res.data.status) {
            setFirstName(user.name),
              setToken(user.sso_token),
              setRole(user.role),
              // setId(newdata.IdentityNumber),
              setDBID(user.user_id),
              setPassword(''),
              setID(''),
              await AsyncStorage.setItem(USERDATA_KEY, JSON.stringify(user));
            navigation.navigate('Home', {Id: user.user_id});
            setStatus('0');
          } else {
            alert(res.data.msg);
          }
        },
        (error) => {
          setLoading(false);
        },
      );
  };

  const currentYear = new Date().getFullYear();

  useFocusEffect(
    React.useCallback(() => {
      async function getData() {
        let BIO = await AsyncStorage.getItem(BIO_KEY);

        let userid = await AsyncStorage.getItem(DBID_KEY);

        let ID = await AsyncStorage.getItem('USER_ID_KEY');

        let BIO_Login_ID = await AsyncStorage.getItem('BIO_SETUP_USER_ID_KEY');

        setUserBioID_For_Login(BIO_Login_ID);
        setUserBioID(ID);
        setIsBioAct(BIO);
        setDBID(userid);
        setID('');
        setPassword('');
      }

      getData();
    }, []),
  );

  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsSupported(compatible);
    })();
  });

  useEffect(() => {
    isBioAct === 'true' && bioToken
      ? handleBiometricAuth()
      : console.log('NAN');
  }, [bioToken]);

  useEffect(() => {
    pushNotifToken ? handleSavePushNotification() : '';
  }, [pushNotifToken]);

  const handleLanguageButton = (lang) => {
    setLocale(lang);
  };

  const sendOTP = async () => {
    let user = userModel;
    let cr01_id: string = decryptData(user.cr01_id);
    let user_id: string = decryptData(user.user_id);
    let dataSet = [null, null, decryptData(user.UserName), sessionId, '3'];
    //console.log(user);
    commonDataService
      .postRequestServiceId('16', JSON.stringify(dataSet))
      .then((res) => {
        if (res.data.status) {
          setCountdown(true);
          setStatus('1');
          setCounterKey((prevKey) => prevKey + 1);
        } else {
          alert(res.data.msg);
        }
      });
  };

  const timeDisplay = (remainingTime) => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  const insets = useSafeAreaInsets();

  const openLogin = async () => {
    await WebBrowser.openBrowserAsync('https://ashmore.sa/auth/registration', {
      showTitle: true,
      toolbarColor: '#ffffff',
      secondaryToolbarColor: '#000000',
      controlsColor: '#007AFF',
      dismissButtonStyle: 'done',
    });
  };

  return (
    <>
      <ImageBackground
        source={require('../assets/images/ashmore_Wallpaper.png')}
        resizeMode="cover"
        style={{
          height: '100%',
        }}>
        <StatusBar
          backgroundColor={colors.background}
          barStyle="dark-content"
        />
        <DisableScreenshot />
        {status == '1' ? (
          //OTP screen
          <KeyboardAwareScrollView>
            <View
              style={{
                justifyContent: 'center',
              }}>
              <MekyalLogo height={60} />
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: sizes.l,
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  marginHorizontal: sizes.sm,
                }}>
                <Pressable
                  onPress={() =>
                    isDark ? handleIsDark(false) : handleIsDark(true)
                  }>
                  <Ionicons
                    name={!isDark ? 'moon' : 'sunny'}
                    size={24}
                    color={colors.primary}
                  />
                </Pressable>
                <Pressable
                  onPress={() =>
                    locale === 'ar' ? setLocale('en') : setLocale('ar')
                  }>
                  <Text p semibold primary>
                    {locale === 'ar' ? 'English' : 'العربية'}
                  </Text>
                </Pressable>
              </View>
              <Block card marginTop={sizes.md}>
                <Block>
                  <Text h5 color={'grey'} align="center">
                    {t('SMS_OTP_Verification')}
                  </Text>
                </Block>
                <View style={{marginHorizontal: sizes.sm}}>
                  <Block marginTop={sizes.sm}>
                    <View style={{margin: sizes.sm}}>
                      <Text semibold>{t('SMS_OTP_DETAIL')}</Text>
                    </View>
                    <View>
                      <View style={{alignItems: 'center'}}>
                        {countdown ? (
                          <CountdownCircleTimer
                            onComplete={() => {
                              setCountdown(false);
                            }}
                            key={counterKey}
                            size={60}
                            isPlaying
                            duration={180}
                            colors={[
                              '#004777',
                              '#F7B801',
                              '#A30000',
                              '#A30000',
                            ]}
                            colorsTime={[7, 5, 2, 0]}>
                            {({remainingTime}) => (
                              <Text>{timeDisplay(remainingTime)}</Text>
                            )}
                          </CountdownCircleTimer>
                        ) : (
                          <View>
                            <Button
                              onPress={() => {
                                //BIOOTP ? handleSMSOTP() : handleResendOTP();
                                sendOTP();
                              }}>
                              <Text color={colors.heading}>
                                {t('Resend_SMS_OTP')}
                              </Text>
                            </Button>
                          </View>
                        )}
                      </View>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                        {/* <OTPInputView
                          style={{width: '100%', height: 100}}
                          pinCount={6}
                          autoFocusOnLoad={false}
                          codeInputFieldStyle={styles.underlineStyleBase}
                          codeInputHighlightStyle={
                            styles.underlineStyleHighLighted
                          }
                          onCodeChanged={(code) => setOTP(code)}
                          onCodeFilled={(code) => {}}
                        /> */}

                        {/* <OTPInputView
                          style={{width: '100%', height: 200}}
                          pinCount={6}
                          keyboardType="number-pad"
                          // code={this.state.code} //You can supply this prop or not. The component will be used as a controlled / uncontrolled component respectively.
                          autoFocusOnLoad={false}
                          onCodeChanged={(code) => setOTP(code)}
                          codeInputHighlightStyle={
                            styles.underlineStyleHighLighted
                          }
                          onCodeFilled={(code) => {
                            verifyOTP(OTP);
                          }}
                        /> */}

                        <View style={{marginTop: sizes.sm}}>
                          <OtpInput
                            numberOfDigits={6}
                            onTextChange={(code) => setOTP(code)}
                            onFilled={(code) => verifyOTP(code)}
                            focusColor={colors.primary}
                            theme={{
                              pinCodeTextStyle: {
                                color: colors.text,
                              },
                              pinCodeContainerStyle: {
                                borderRadius: 0,
                              },
                            }}
                          />
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                          }}>
                          <Button
                            onPress={() => {
                              setStatus('0');
                              setBIOOTP(false);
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
                            onPress={() => verifyOTP(OTP)}
                            width={'30%'}
                            primary
                            marginVertical={sizes.sm}
                            marginHorizontal={sizes.sm}>
                            <Text bold primary color={'#fff'}>
                              {t('Verify')}
                            </Text>
                          </Button>
                        </View>
                      </View>
                    </View>
                  </Block>
                </View>
              </Block>
            </View>
          </KeyboardAwareScrollView>
        ) : status == '3' ? (
          // setup Biometric
          <ScrollView>
            <Block marginTop={sizes.l} marginHorizontal={sizes.sm}>
              <View
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  marginTop: sizes.l,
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
                      marginRight={2}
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

              <View style={{backgroundColor: colors.white, padding: sizes.sm}}>
                <Formik
                  enableReinitialize={true}
                  initialValues={{
                    nin: ID ? ID : '',
                    password: password ? password : '',
                  }}
                  validationSchema={validationSchema}
                  onSubmit={handleFormSubmitBio}>
                  {({
                    handleChange,
                    handleSubmit,
                    values,
                    errors,
                    touched,
                    setFieldValue,
                  }) => (
                    <Block marginVertical={sizes.sm}>
                      <Text primary h4 marginBottom={sizes.xs}>
                        {t('SetupBiometrics')}
                      </Text>
                      <Text primary>{t('email')}</Text>

                      <TextInput
                        onChangeText={(value) => {
                          setID(value);
                          setFieldValue('nin', value);
                        }}
                        autoCapitalize="none"
                        placeholder="xyz@domain.com"
                        placeholderTextColor="#999" // optional
                        keyboardType="email-address"
                        style={{
                          height: 40,
                          textAlign: locale === 'ar' ? 'right' : 'left',
                          backgroundColor: '#fff',
                          borderColor: '#dedede',
                          borderWidth: 1,
                          paddingHorizontal: 10,
                          borderRadius: 0, // optional, to make it look nicer
                        }}
                      />
                      {touched.nin && errors.nin && (
                        <Text color={colors.danger}>
                          {t('email_pattren_error')}
                        </Text>
                      )}
                      <Text primary marginTop={sizes.sm}>
                        {t('Password')}
                      </Text>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          borderColor: '#dedede',
                          borderWidth: 1,
                          backgroundColor: '#fff',
                        }}>
                        <TextInput
                          secureTextEntry={!show}
                          onChangeText={(value) => {
                            setPassword(value);
                            setFieldValue('password', value);
                          }}
                          placeholder="xxxxxxxxxx"
                          placeholderTextColor="#999"
                          autoCapitalize="none"
                          style={{
                            height: 40,
                            flex: 1,
                            textAlign: locale === 'ar' ? 'right' : 'left',
                            paddingHorizontal: 10,
                          }}
                        />

                        <Pressable
                          onPress={() => setShow(!show)}
                          style={{paddingHorizontal: 8}}>
                          <Ionicons
                            name={show ? 'eye-off' : 'eye'}
                            size={20}
                            color={colors.buttonColor}
                          />
                        </Pressable>
                      </View>

                      {touched.password && errors.password && (
                        <Text color={colors.danger}>{t('enter_password')}</Text>
                      )}
                      <Block
                        marginTop={sizes.xs}
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          alignItems: 'center', // vertically center
                        }}>
                        <Checkbox
                          style={{
                            marginRight: locale === 'ar' ? 0 : 8,
                            marginLeft: locale === 'ar' ? 8 : 0,
                          }}
                          value={bioCheckbox}
                          onValueChange={() => setBioCheckbox(!bioCheckbox)}
                          color={bioCheckbox ? colors.buttonColor : undefined}
                        />
                        <Block>
                          <Text
                            size={10}
                            lineHeight={15}
                            color={colors.black}
                            style={{
                              textAlign: locale === 'ar' ? 'right' : 'left',
                              paddingHorizontal: 2,
                            }}>
                            {t('BioCheckbox')}
                          </Text>
                        </Block>
                      </Block>

                      <Block
                        style={{
                          marginTop: sizes.sm,
                          marginHorizontal: 5,
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          justifyContent: 'center',
                        }}>
                        <Button
                          onPress={() => {
                            setStatus('0');
                          }}
                          width={'45%'}
                          primary>
                          <Text bold primary color={'#fff'}>
                            {t('Back')}
                          </Text>
                        </Button>
                        <Button
                          width={'45%'}
                          disabled={!bioCheckbox}
                          marginHorizontal={5}
                          onPress={() => handleSubmit()}
                          color={colors.buttonColor}>
                          <Text white>{t('continue')}</Text>
                        </Button>
                      </Block>
                    </Block>
                  )}
                </Formik>
              </View>
            </Block>
          </ScrollView>
        ) : (
          // Signin screen
          <>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View>
                <View>
                  <Block marginTop={sizes.md}>
                    <View
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        marginTop: sizes.l,
                        alignItems: 'center',

                        marginHorizontal: sizes.sm,
                      }}>
                      <View style={{width: '50%'}}>
                        <MekyalLogo width={180} height={60} signin={true} />
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent:
                            locale === 'ar' ? 'flex-start' : 'flex-end',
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
                            size={24}
                            marginRight={2}
                            color={isDark ? colors.white : colors.buttonColor}
                            name={!isDark ? 'moon' : 'sunny'}></Ionicons>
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

                    <View
                      style={{marginVertical: sizes.sm, paddingHorizontal: 16}}>
                      <View
                        style={{
                          alignItems: 'center',
                          alignSelf:
                            locale === 'ar' ? 'flex-end' : 'flex-start',
                        }}></View>
                    </View>
                    <Block
                      marginTop={sizes.m}
                      color={colors.white}
                      blur
                      intensity={10}
                      overflow="hidden"
                      tint={colors.blurTint}
                      marginHorizontal={sizes.sm}>
                      <Formik
                        enableReinitialize={true}
                        initialValues={{
                          nin: ID ? ID : '',
                          password: password ? password : '',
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
                            marginLeft={sizes.sm}
                            marginRight={sizes.sm}
                            marginTop={0}
                            shadow={!isAndroid}>
                            <Block
                              flex={0}
                              radius={sizes.sm}
                              overflow="hidden"
                              justify="space-evenly"
                              paddingVertical={sizes.sm}>
                              <Block
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                  borderBottomColor: '#444',
                                  borderBottomWidth: 1,
                                  paddingBottom: 0,
                                }}>
                                <Block marginVertical={sizes.sm}>
                                  <HeadingComponent
                                    color={colors.primary}
                                    text={t('welcome_to')}
                                    size={16}
                                  />
                                  <HeadingComponent
                                    color={colors.primary}
                                    text={t('AshmoreInvest')}
                                    size={16}
                                  />
                                  <HeadingComponent
                                    color={colors.primary}
                                    text="(ashmore.sa)"
                                    size={16}
                                  />
                                </Block>
                              </Block>

                              <Block paddingTop={20}>
                                <Text weight="700" color={colors.black}>
                                  {t('email')}
                                </Text>
                                <TextInput
                                  placeholderTextColor={'#999'}
                                  value={ID}
                                  autoCapitalize="none"
                                  placeholder="xyz@domain.com"
                                  keyboardType="email-address"
                                  onChangeText={(value) => {
                                    setID(value);
                                    setFieldValue('nin', value);
                                  }}
                                  style={{
                                    textAlign:
                                      locale === 'ar' ? 'right' : 'left',
                                    backgroundColor: '#fff',
                                    borderColor: '#dedede',
                                    borderWidth: 1,

                                    paddingHorizontal: 10,

                                    height: 40, // 👈 increased input height
                                  }}
                                />

                                {touched.nin && errors.nin && (
                                  <Text color={colors.danger}>
                                    {t('email_pattren_error')}
                                  </Text>
                                )}

                                <Block>
                                  <Text weight="700" color={colors.black}>
                                    {t('Password')}
                                  </Text>
                                  {locale === 'en' ? (
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        backgroundColor: '#fff',
                                        borderColor: '#dedede',
                                        borderWidth: 1,
                                        paddingHorizontal: 8,
                                        height: 40, // height of the input box
                                      }}>
                                      <TextInput
                                        placeholderTextColor={'#999'}
                                        value={password}
                                        placeholder="xxxxxxxxxx"
                                        secureTextEntry={!show} // 👈 replaces "type" from NativeBase
                                        autoCapitalize="none"
                                        onChangeText={(value) => {
                                          setPassword(value);
                                          setFieldValue('password', value);
                                        }}
                                        style={{
                                          flex: 1,
                                          textAlign:
                                            locale === 'ar' ? 'right' : 'left',
                                          paddingVertical:
                                            Platform.OS !== 'android' ? 4 : 2,
                                        }}
                                      />

                                      <Pressable onPress={() => setShow(!show)}>
                                        <Ionicons
                                          name={show ? 'eye-off' : 'eye'} // 👈 toggles icon
                                          size={22}
                                          color={colors.buttonColor}
                                          style={{marginHorizontal: 8}}
                                        />
                                      </Pressable>
                                    </View>
                                  ) : (
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        backgroundColor: '#fff',
                                        borderColor: '#dedede',
                                        borderWidth: 1,
                                        height: 40, // 👈 fixed height
                                      }}>
                                      <Pressable
                                        onPress={() => setShow(!show)}
                                        style={{paddingHorizontal: 8}}>
                                        <Ionicons
                                          name={show ? 'eye' : 'eye-off'}
                                          size={20}
                                          color={colors.buttonColor}
                                        />
                                      </Pressable>

                                      <TextInput
                                        value={password}
                                        secureTextEntry={!show}
                                        autoCapitalize="none"
                                        onChangeText={(value) => {
                                          setPassword(value);
                                          setFieldValue('password', value);
                                        }}
                                        style={{
                                          flex: 1,
                                          textAlign:
                                            locale === 'ar' ? 'right' : 'left',
                                          paddingVertical:
                                            Platform.OS !== 'android' ? 4 : 2,
                                        }}
                                      />
                                    </View>
                                  )}
                                </Block>

                                {touched.password && errors.password && (
                                  <Text color={colors.danger}>
                                    {t('enter_password')}
                                  </Text>
                                )}
                              </Block>
                              {/* checkbox terms */}
                              <Block
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}
                                marginBottom={sizes.sm}>
                                <Text
                                  color={colors.buttonColor}
                                  semibold
                                  onPress={() => {
                                    navigation.navigate('Forget Password');
                                  }}>
                                  {t('Forget_Password')}
                                </Text>
                              </Block>

                              <Button
                                width={'50%'}
                                color={colors.buttonColor}
                                // shadow={!isAndroid}
                                marginVertical={sizes.s}
                                marginHorizontal={'25%'}
                                onPress={() => handleSubmit()}>
                                <Text bold primary color={'#fff'}>
                                  {t('login')}
                                </Text>
                              </Button>
                              <Block align="center" marginTop={sizes.s}>
                                <Pressable
                                  onPress={() => handleBiometricAuth()}>
                                  <Ionicons
                                    name="finger-print"
                                    size={32}
                                    color="#444"
                                    m></Ionicons>
                                </Pressable>
                              </Block>
                              <Block align="center" marginVertical={sizes.sm}>
                                <Text color={colors.black}>
                                  {t('Dont_Have_Account')}{' '}
                                  <Text
                                    color={colors.buttonColor}
                                    semibold
                                    onPress={() => openLogin()}
                                    weight="700">
                                    {t('sign_up_newuser')}
                                  </Text>
                                </Text>
                              </Block>
                            </Block>
                          </Block>
                        )}
                      </Formik>
                    </Block>
                  </Block>
                </View>
              </View>
              <View style={{height: '20%'}}></View>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}></View>
            </ScrollView>
            <View style={{flex: 1}}>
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
                      onPress={() =>
                        Linking.openURL('https://www.ashmoregroup.com')
                      }
                      style={{
                        fontSize: 14,
                        textDecorationLine: 'underline',
                      }}>
                      {t('ashmoreGroup')}
                    </Text>
                  </Text>
                </LinearGradient>
              </View>
            </View>
          </>
        )}

        {loading ? <Loading /> : <></>}
      </ImageBackground>
    </>
  );
};

export default Signin;
