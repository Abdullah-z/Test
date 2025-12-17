import {
  View,
  ScrollView,
  Alert,
  Platform,
  Pressable,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Block, Button, Switch, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Ionicons} from '@expo/vector-icons';
import {useNavigation} from '@react-navigation/core';

import * as Animatable from 'react-native-animatable';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import CommonDataService, {
  decryptData,
  USERDATA_KEY,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import DisableScreenshot from '../components/DisableScreenshot';
import MekyalLogo from '../components/MekyalLogo';
import {navigationRef} from '../services/NavigationService';
import jsSHA from 'jssha';
import CustomAlert from '../components/CustomAlert';
import {Avatar, AvatarImage} from '@/components/ui/avatar';

const UserProfile = () => {
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [status, setStatus] = useState('0');
  const {
    cr_Id,
    firstName,
    role,
    userData,
    setFirstName,
    setToken,
    setRole,
    setDBID,
    setID,
    setPassword,
    show_Alert,
    setShow_Alert,
  } = useData();

  const {locale, setLocale} = useTranslation();
  const {isDark, setIsDark} = useData();
  const [loading, setLoading] = useState(false);
  const {balance, IBAN} = useData();
  const {isBioAct, setIsBioAct} = useData();

  const [smsNotif, setSmsNotif] = useState(false);
  const [emailNotif, setEmailNotif] = useState(false);
  const [inAppNotif, setInAppNotif] = useState(false);
  const [clientBanks, setClientBanks] = useState([]);
  const [clientData, setClientData] = useState();
  const [step, setStep] = useState(0); // for conditional Rendering
  const {handleIsDark} = useData();
  console.log(isBioAct, 'isBioAct');

  let STORAGE_KEY2 = 'storeLocale';
  let BIO_KEY = 'biokey';

  const [pushToken, setPushToken] = useState('');
  const key = 'PushNotificationKey';

  const commonDataService = new CommonDataService();

  const Get_Useter_Detail = async () => {
    let user = await AsyncStorage.getItem(USERDATA_KEY);
  };

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY2, locale);
      await AsyncStorage.setItem(BIO_KEY, isBioAct);
    } catch (e) {}
  };

  const Bio_State_Save = async (value) => {
    try {
      await AsyncStorage.setItem(BIO_KEY, value);
    } catch (e) {
      console.log('Error saving data', e);
    }
  };

  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    Get_Useter_Detail();
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsSupported(compatible);
    })();
  });

  const fallBacktoDefaultAuth = () => {};

  const alertComponent = (title, mess, btnTxt, btnFunc) => {
    return Alert.alert(title, mess, [
      {
        text: btnTxt,
        onPress: btnFunc,
      },
    ]);
  };

  const fetchNotifStatus = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.GET_NOTIFICATION_STATUS)
      .then((res) => {
        let data = JSON.parse(res.data.Content);
        setEmailNotif(data.B_EMAIL);
        setSmsNotif(data.B_SMS);
        setInAppNotif(data.B_APP);
      });
  };

  const HandleEnableNotif = () => {
    commonDataService
      .executeApiCall(SERVICE_ROUTE.ENABLE_NOTIFICATION, {
        B_SMS: smsNotif,
        B_EMAIL: emailNotif,
        B_APP: inAppNotif,
      })
      .then((res) => {});
  };

  useEffect(() => {
    // fetchNotifStatus();
    GetBioStatus();
  }, []);

  const GetBioStatus = async () => {
    const bioState = await AsyncStorage.getItem(BIO_KEY);
    const bio_User_Check = await AsyncStorage.getItem(
      // for specific Bio user
      'BIO_SETUP_USER_ID_KEY',
    );
    console.log('bio_User_Check', bioState);
    let userId_From_Login = decryptData(JSON.parse(bio_User_Check));
    let userId_Current = decryptData(cr_Id.user_id);
    console.log('userId_From_Login', userId_From_Login);
    console.log('userId_Current', userId_Current);
    setIsBioAct(
      bioState && userId_From_Login == userId_Current ? 'true' : 'false',
    );
  };

  useEffect(() => {
    HandleEnableNotif();
  }, [smsNotif, emailNotif, inAppNotif]);

  const TwoButtonAlert = () => (
    setIsBioAct('true'),
    Alert.alert(t('success'), t('BiometricActivated'), [
      {
        text: 'Ok',
        onPress: async () => await Bio_State_Save('true'),
      },
    ])
  );

  const handleBiometricAuth = async () => {
    if (isBioAct != 'true') {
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
        (supportedBiometrics =
          await LocalAuthentication.supportedAuthenticationTypesAsync()),
          await AsyncStorage.setItem(
            'USER_ID_KEY',
            JSON.stringify(decryptData(cr_Id?.user_id)),
          ),
          await AsyncStorage.setItem('biokey', 'true');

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
        await AsyncStorage.setItem(
          // for specific Bio user
          'BIO_SETUP_USER_ID_KEY',
          JSON.stringify(cr_Id.user_id),
        ),
          TwoButtonAlert();
      } else {
        fallBacktoDefaultAuth();
      }
    } else {
      Bio_State_Save('false');
      setIsBioAct('false');
    }
  };

  const handleBiometricSetup = () => {
    setLoading(true);
    const shaObj = new jsSHA('SHA-512', 'TEXT', {encoding: 'UTF8'});
    let ID = shaObj.update(user?.UserName);
    let password = shaObj.update(Password);
    let sessionId = shaObj.update(user);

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

        // if (
        //   user &&
        //   user.status &&
        //   user.systemConfig &&
        //   user.systemConfig.otp_enabled === 1
        // ) {
        //   let otp_response = user.OTPRespose;
        //   // setUserModel(user);
        //   if (otp_response.status) {
        //     setCounterKey((pKey) => pKey + 1);
        //     setStatus('1');
        //   } else {
        //     alert(t('otp_locked'));
        //   }
        // } else if

        if (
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
            setPassword('');
          // await AsyncStorage.setItem(USERDATA_KEY, JSON.stringify(user));
        } else {
          alert(user.msg);
          //setStatus('1');
        }
      },
      (error) => {
        setLoading(false);
        console.log(error);
      },
    );
  };

  // useEffect(() => {
  //   async function getData() {
  //     setLoading(true);
  //     commonDataService
  //       .postRequest('Client_Portal', 'get_client_details', '')
  //       .then(
  //         (res) => {
  //           setLoading(false);
  //           if (res.data.status == 'true') {
  //             console.log('Client Data:', JSON.stringify(res.data));
  //             setClientData(res.data.client_data);
  //             setClientBanks(res.data.account_data);
  //             // this.loadingService.showLoading(false);
  //             // this.client_data = data.client_data;
  //             // this.client_bank = data.account_data;
  //           } else {
  //             //   this.loadingService.showLoading(false);
  //             //   console.log(data);
  //             // }
  //           }
  //         },
  //         (error) => {
  //           setLoading(false);
  //         },
  //       );
  //   }
  //   getData();
  // }, []);

  return loading ? (
    <Loading />
  ) : (
    <>
      <DisableScreenshot />
      <CustomAlert Open_Alert={show_Alert} type={'logout'} />

      <ScrollView>
        <Animatable.View
          duration={500}
          delay={300}
          animation={'fadeInRight'}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            //alignItems: locale === 'ar' ? 'flex-start' : 'flex-end',
            // marginHorizontal: sizes.sm,
          }}>
          <Block>
            <MekyalLogo height={50} profile={true} />
          </Block>

          <Block center align="flex-end" marginHorizontal={sizes.sm}>
            <Button
              color={colors.red}
              row
              paddingHorizontal={sizes.xs}
              marginVertical={sizes.sm}
              width={'60%'}
              onPress={() => setShow_Alert(true)}>
              <Text white p marginHorizontal={sizes.xs}>
                {t('Logout')}
              </Text>

              <Ionicons name="log-out-outline" size={20} color="#fff" />
            </Button>
          </Block>
        </Animatable.View>

        <Animatable.View
          duration={500}
          delay={300}
          animation={'fadeIn'}
          style={{
            marginHorizontal: sizes.sm,
          }}>
          <View style={{alignItems: 'center', marginVertical: sizes.xs}}>
            {/* <Avatar
              size={'2xl'}
              backgroundColor={colors.primary}
              overflow={'hidden'}>
              <Image
                source={require('../assets/icons/white_Person.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  marginTop: 25,
                  resizeMode: 'contain',
                  borderRadius: 999, // ensures it's circular
                }}
              />
            </Avatar> */}

            <Avatar size="2xl" style={{backgroundColor: colors.primary}}>
              <AvatarImage
                source={require('../assets/icons/white_Person.png')}
              />
            </Avatar>

            <Text
              marginVertical={sizes.xs}
              h5
              bold
              center
              marginHorizontal={sizes.md}
              color={isDark ? colors.white : colors.primary}>
              {locale === 'ar' ? userData?.name_sec : userData?.name}
            </Text>
            {/* <Text primary center bold>
              {userNIN}
            </Text> */}

            <Button
              color={isDark ? colors.card : colors.primary}
              style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}
              paddingHorizontal={sizes.sm}
              marginVertical={sizes.sm}
              width={'50%'}
              onPress={() => navigation.navigate('ProfileData')}>
              <Text color={colors?.white} p paddingHorizontal={sizes.s}>
                {t('editProfile')}
              </Text>

              <Ionicons name="person" color={colors.white} size={20} />
            </Button>
          </View>
        </Animatable.View>

        {/* <Animatable.View duration={500} delay={300} animation={'fadeInRight'}>
            <Pressable onPress={() => setStep(1)}>
              <Block card marginHorizontal={sizes.sm} marginVertical={sizes.xs}>
                <Block
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  }}>
                  <Block
                    flex={2}
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Icon
                      as={Ionicons}
                      name={'wallet'}
                      size="6"
                      color={isDark ? colors.white : colors.primary}
                    />
                    <Text
                      color={isDark ? colors.white : '#000'}
                      p
                      marginHorizontal={sizes.xs}>
                      {t('profile_Data')}
                    </Text>
                  </Block>
                  <Block align={locale === 'ar' ? 'flex-start' : 'flex-end'}>
                    <Icon
                      as={Ionicons}
                      name={
                        locale === 'ar'
                          ? 'chevron-back'
                          : 'chevron-forward-outline'
                      }
                      size="7"
                      color={isDark ? colors.white : colors.primary}
                    />
                  </Block>
                </Block>
              </Block>
            </Pressable>
          </Animatable.View> */}

        <Animatable.View duration={600} delay={300} animation={'fadeInRight'}>
          <Pressable onPress={() => navigation.navigate('Change Password')}>
            <Block card marginHorizontal={sizes.sm} marginVertical={sizes.xs}>
              <Block
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}>
                <Block
                  flex={2}
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  }}>
                  <Ionicons
                    name="lock-open-outline"
                    size={24}
                    color={isDark ? colors.white : colors.primary}
                  />

                  <Text
                    color={isDark ? colors.white : '#000'}
                    p
                    marginHorizontal={sizes.xs}>
                    {t('change_password')}
                  </Text>
                </Block>
                <Block align={locale === 'ar' ? 'flex-start' : 'flex-end'}>
                  <Ionicons
                    name={
                      locale === 'ar'
                        ? 'chevron-back'
                        : 'chevron-forward-outline'
                    }
                    size={24}
                    color={isDark ? colors.white : colors.primary}
                  />
                </Block>
              </Block>
            </Block>
          </Pressable>
        </Animatable.View>

        <Animatable.View duration={600} delay={300} animation={'fadeInRight'}>
          <Block card marginHorizontal={sizes.sm} marginVertical={sizes.xs}>
            <Block
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
              }}>
              <Block
                flex={2}
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}>
                <Ionicons
                  name="finger-print-outline"
                  size={24}
                  color={isDark ? colors.white : colors.primary}
                />

                <Text
                  color={isDark ? colors.white : '#000'}
                  p
                  marginHorizontal={sizes.xs}>
                  {t('finger_enable')} / {t('faceID')}
                </Text>
              </Block>
              <Block align={locale === 'ar' ? 'flex-start' : 'flex-end'}>
                <Switch
                  activeFillColor={
                    isBioAct === 'true' ? colors?.primary : colors.primary
                  }
                  inactiveFillColor={colors.gray}
                  checked={isBioAct === 'true' ? true : false}
                  onPress={handleBiometricAuth}
                />
              </Block>
            </Block>
          </Block>
        </Animatable.View>

        <Animatable.View duration={500} delay={300} animation={'fadeInRight'}>
          <Block
            card
            marginHorizontal={sizes.sm}
            marginVertical={sizes.xs}
            justify="space-between"
            style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
            <Block
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                alignItems: 'center',
              }}>
              <Ionicons
                name={'moon'}
                size={24}
                color={isDark ? colors.white : colors.primary}
              />
              <Text
                color={isDark ? colors.white : '#000'}
                p
                marginHorizontal={sizes.xs}>
                {t('dark')}
              </Text>
            </Block>
            <Switch
              activeFillColor={isDark ? colors?.primary : colors.primary}
              inactiveFillColor={colors.gray}
              checked={isDark}
              onPress={(checked) => handleIsDark(checked)}
            />
          </Block>
        </Animatable.View>

        <Animatable.View duration={800} delay={300} animation={'fadeInRight'}>
          <Block
            card
            marginHorizontal={sizes.sm}
            marginVertical={sizes.xs}
            justify="space-between"
            style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
            <Block
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                alignItems: 'center',
              }}>
              <Ionicons
                name="language-outline"
                size={24}
                color={isDark ? colors.white : colors.primary}
              />
              <Text p marginHorizontal={sizes.xs}>
                العربية
              </Text>
            </Block>

            <Switch
              activeFillColor={isDark ? colors?.primary : colors.primary}
              inactiveFillColor={colors.gray}
              checked={locale === 'ar'}
              onPress={(checked) => {
                checked ? setLocale('ar') : setLocale('en');
              }}
            />
          </Block>
        </Animatable.View>
      </ScrollView>
    </>
  );
};

export default UserProfile;
