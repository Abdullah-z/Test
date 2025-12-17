import {View, ScrollView, Alert, Platform, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Block, Button, Switch, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks/';

import {useNavigation} from '@react-navigation/core';

import * as Animatable from 'react-native-animatable';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import CommonDataService, {
  numberWithCommas,
  USERDATA_KEY,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import DisableScreenshot from '../components/DisableScreenshot';
import MekyalLogo from '../components/MekyalLogo';
import {navigationRef} from '../services/NavigationService';

const ProfileData = () => {
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {firstName, role, userData} = useData();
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
  const [step, setStep] = useState(1); // for conditional Rendering
  const {handleIsDark} = useData();

  let STORAGE_KEY2 = 'storeLocale';
  let BIO_KEY = 'biokey';

  const [pushToken, setPushToken] = useState('');
  const key = 'PushNotificationKey';

  const commonDataService = new CommonDataService();

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY2, locale);
      await AsyncStorage.setItem(BIO_KEY, isBioAct);

      console.log('Data successfully saved');
    } catch (e) {
      console.log('Failed to save the data to the storage');
    }
  };

  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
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
    fetchNotifStatus();
  }, []);

  useEffect(() => {
    HandleEnableNotif();
  }, [smsNotif, emailNotif, inAppNotif]);

  const TwoButtonAlert = () => (
    Alert.alert(t('Success'), t('BiometricActivated'), [
      {
        text: 'Ok',
        onPress: () => console.log('Ok Pressed'),
      },
    ]),
    setIsBioAct('true')
  );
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
  };

  useEffect(() => {
    async function getData() {
      setLoading(true);
      commonDataService
        .postRequest('Client_Portal', 'get_client_details', '')
        .then(
          (res) => {
            setLoading(false);
            if (res.data.status == 'true') {
              setClientData(res.data.client_data);
              setClientBanks(res.data.account_data);
              // this.loadingService.showLoading(false);
              // this.client_data = data.client_data;
              // this.client_bank = data.account_data;
            } else {
              //   this.loadingService.showLoading(false);
              //   console.log(data);
              // }
            }
          },
          (error) => {
            setLoading(false);
          },
        );
    }
    getData();
  }, []);

  return loading ? (
    <Loading />
  ) : (
    <>
      <DisableScreenshot />
      {step === 1 ? (
        <ScrollView>
          <Animatable.View duration={600} delay={300} animation={'fadeInRight'}>
            <Block marginHorizontal={15} marginVertical={10}>
              <Text h5 bold marginHorizontal={5} marginBottom={5}>
                {t('main_info')}
              </Text>
              <Block card color={isDark ? colors.primary : colors.white}>
                <Block
                  marginTop={10}
                  style={{width: '100%', paddingBottom: 10, paddingBottom: 5}}>
                  <Text p semibold>
                    {locale === 'ar' ? clientData?.name_sec : clientData?.name}
                  </Text>
                </Block>
              </Block>
            </Block>
            <Block marginHorizontal={15} marginVertical={5}>
              <Text h5 bold marginHorizontal={5} marginBottom={5}>
                {t('contact_detail')}
              </Text>
              <Block card color={isDark ? colors.primary : colors.white}>
                <Block
                  marginTop={10}
                  style={{
                    width: '100%',
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  }}>
                  <Block>
                    <Text semibold>{t('mobile_no')}:</Text>
                  </Block>
                  <Block>
                    <Text marginTop={2}>{clientData?.mobile_no}</Text>
                  </Block>
                </Block>
                <Block
                  style={{
                    width: '100%',
                    paddingBottom: 10,
                    paddingBottom: 5,
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  }}>
                  <Block>
                    <Text semibold>{t('email')}:</Text>
                  </Block>
                  <Block>
                    <Text marginTop={2}>{clientData?.email}</Text>
                  </Block>
                </Block>
              </Block>
            </Block>
            <Block marginHorizontal={15} marginVertical={5}>
              <Text h5 bold marginHorizontal={5} marginBottom={5}>
                {t('id_detail')}
              </Text>
              <Block card color={isDark ? colors.primary : colors.white}>
                <Block
                  marginTop={10}
                  style={{width: '100%', paddingBottom: 10, paddingBottom: 5}}>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text semibold>{t('id_type')}: </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.id_type
                          ? locale === 'ar'
                            ? clientData?.id_type_ar
                            : clientData?.id_type
                          : '--'}
                      </Text>
                    </Block>
                  </Block>

                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('id_no')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.id_number ? clientData?.id_number : '--'}
                      </Text>
                    </Block>
                  </Block>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('id_issue_g')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.issue_date
                          ? clientData?.issue_date.substring(0, 10)
                          : '--'}
                      </Text>
                    </Block>
                  </Block>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('id_expiry_g')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.exp_date
                          ? clientData?.exp_date.substring(0, 10)
                          : '--'}
                      </Text>
                    </Block>
                  </Block>
                </Block>
              </Block>
            </Block>
            <Block marginHorizontal={15} marginVertical={5}>
              <Text h5 bold marginHorizontal={5} marginBottom={5}>
                {t('address_detail')}
              </Text>
              <Block card color={isDark ? colors.primary : colors.white}>
                <Block
                  marginTop={10}
                  style={{width: '100%', paddingBottom: 10, paddingBottom: 5}}>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text semibold>{t('district')}: </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.district ? clientData?.district : '--'}
                      </Text>
                    </Block>
                  </Block>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('street')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.street ? clientData?.street : '--'}
                      </Text>
                    </Block>
                  </Block>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('po_box')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {clientData?.cr03_zipcode
                          ? clientData?.cr03_zipcode
                          : '--'}
                      </Text>
                    </Block>
                  </Block>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('city')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {locale === 'ar'
                          ? clientData?.city_sec
                            ? clientData?.city_sec
                            : '--'
                          : clientData?.city
                          ? clientData?.city
                          : '--'}
                      </Text>
                    </Block>
                  </Block>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    }}>
                    <Block>
                      <Text marginTop={2} semibold>
                        {t('country')}:{' '}
                      </Text>
                    </Block>
                    <Block>
                      <Text>
                        {locale === 'ar'
                          ? clientData?.country_sec
                            ? clientData?.country_sec
                            : '--'
                          : clientData?.country
                          ? clientData?.country
                          : '--'}
                      </Text>
                    </Block>
                  </Block>
                </Block>
              </Block>
            </Block>
            <Block marginHorizontal={15} marginVertical={5}>
              <Text h5 bold marginHorizontal={5} marginBottom={5}>
                {t('accounts')}
              </Text>
              <Block>
                {clientBanks ? (
                  clientBanks.map((item, number) => {
                    return (
                      <Block
                        card
                        key={number}
                        marginBottom={sizes.s}
                        color={isDark ? colors.primary : colors.white}
                        style={{
                          width: '100%',
                        }}>
                        <Block>
                          <View
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Block>
                              <Text semibold>{t('bank_name')}:</Text>
                            </Block>
                            <Block>
                              <Text>
                                {locale === 'ar'
                                  ? item?.BANK_NAME_AR
                                  : item.BANK_NAME}
                              </Text>
                            </Block>
                          </View>
                          <View
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Block>
                              <Text semibold>{t('account_name')}:</Text>
                            </Block>
                            <Block>
                              <Text>{item.ACCOUNT_NAME}</Text>
                            </Block>
                          </View>
                          <View
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Block>
                              <Text semibold>{t('account_number')}:</Text>
                            </Block>
                            <Block>
                              <Text>{item.ACCOUNT_NO}</Text>
                            </Block>
                          </View>
                          <View
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Block>
                              <Text semibold>{t('iban')}:</Text>
                            </Block>
                            <Block>
                              <Text>{item.IBAN_NO}</Text>
                            </Block>
                          </View>
                          {/* <View
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Text bold>{t('currency')}</Text>
                            <Text>
                              {' '}
                              {locale === 'ar'
                                ? item.CURRENCYAR
                                : item.CURRENCY}
                            </Text>
                          </View> */}
                        </Block>
                      </Block>
                    );
                  })
                ) : (
                  <></>
                )}
              </Block>
            </Block>
          </Animatable.View>
          <View style={{height: 50}}></View>
        </ScrollView>
      ) : (
        <></>
        // <ScrollView>
        //   <Animatable.View
        //     duration={500}
        //     delay={300}
        //     animation={'fadeInRight'}
        //     style={{
        //       alignItems: locale === 'ar' ? 'flex-start' : 'flex-end',
        //       marginHorizontal: sizes.sm,
        //     }}>
        //     <Button
        //       color={colors.red}
        //       radius={30}
        //       row
        //       paddingHorizontal={sizes.xs}
        //       marginVertical={sizes.sm}
        //       width={'35%'}
        //       onPress={() =>
        //         Alert.alert(t('Logout'), t('logout_popup'), [
        //           {
        //             text: t('cancel'),
        //           },
        //           {
        //             text: t('Logout'),
        //             onPress: async () => {
        //               await AsyncStorage.removeItem(USERDATA_KEY);
        //               const navigation = navigationRef.current;
        //               if (navigation) {
        //                 navigation.reset({
        //                   index: 0,
        //                   routes: [{name: 'Sign In2'}],
        //                 });
        //               }
        //             },
        //           },
        //         ])
        //       }>
        //       <Text white p marginHorizontal={sizes.xs}>
        //         {t('Logout')}
        //       </Text>
        //       <Icon
        //         as={Ionicons}
        //         name={'log-out-outline'}
        //         size="5"
        //         color={colors.white}
        //       />
        //     </Button>
        //   </Animatable.View>

        //   <Animatable.View
        //     duration={500}
        //     delay={300}
        //     animation={'fadeIn'}
        //     style={{
        //       alignItems: locale === 'ar' ? 'flex-start' : 'flex-end',
        //       marginHorizontal: sizes.sm,
        //     }}>
        //     <View style={{alignItems: 'center', marginVertical: sizes.xs}}>
        //       <Avatar
        //         size={'2xl'}
        //         backgroundColor={colors.card}
        //         source={require('../assets/icons/light/person_Avatar.png')}
        //       />

        //       <Text
        //         marginVertical={sizes.xs}
        //         h5
        //         center
        //         marginHorizontal={sizes.md}
        //         color={isDark ? colors.white : colors.primary}>
        //         {locale === 'ar' ? userData?.name_sec : userData?.name}
        //       </Text>
        //       {/* <Text primary center bold>
        //       {userNIN}
        //     </Text> */}

        //       <Button
        //         color={isDark ? colors.card : colors.primary}
        //         radius={30}
        //         style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}
        //         paddingHorizontal={sizes.sm}
        //         marginVertical={sizes.sm}
        //         width={'50%'}
        //         onPress={() => setStep(1)}>
        //         <Text color={colors?.white} p paddingHorizontal={sizes.s}>
        //           {t('editProfile')}
        //         </Text>
        //         <Icon
        //           as={Ionicons}
        //           name={'create-outline'}
        //           size="5"
        //           color={colors?.white}
        //         />
        //       </Button>
        //     </View>
        //   </Animatable.View>

        //   {/* <Animatable.View duration={500} delay={300} animation={'fadeInRight'}>
        //     <Pressable onPress={() => setStep(1)}>
        //       <Block card marginHorizontal={sizes.sm} marginVertical={sizes.xs}>
        //         <Block
        //           style={{
        //             flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
        //           }}>
        //           <Block
        //             flex={2}
        //             style={{
        //               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
        //             }}>
        //             <Icon
        //               as={Ionicons}
        //               name={'wallet'}
        //               size="6"
        //               color={isDark ? colors.white : colors.primary}
        //             />
        //             <Text
        //               color={isDark ? colors.white : '#000'}
        //               p
        //               marginHorizontal={sizes.xs}>
        //               {t('profile_Data')}
        //             </Text>
        //           </Block>
        //           <Block align={locale === 'ar' ? 'flex-start' : 'flex-end'}>
        //             <Icon
        //               as={Ionicons}
        //               name={
        //                 locale === 'ar'
        //                   ? 'chevron-back'
        //                   : 'chevron-forward-outline'
        //               }
        //               size="7"
        //               color={isDark ? colors.white : colors.primary}
        //             />
        //           </Block>
        //         </Block>
        //       </Block>
        //     </Pressable>
        //   </Animatable.View> */}

        //   <Animatable.View duration={600} delay={300} animation={'fadeInRight'}>
        //     <Pressable onPress={() => navigation.navigate('Change Password')}>
        //       <Block card marginHorizontal={sizes.sm} marginVertical={sizes.xs}>
        //         <Block
        //           style={{
        //             flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
        //           }}>
        //           <Block
        //             flex={2}
        //             style={{
        //               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
        //             }}>
        //             <Icon
        //               as={Ionicons}
        //               name={'lock-open'}
        //               size="6"
        //               color={isDark ? colors.white : colors.primary}
        //             />
        //             <Text
        //               color={isDark ? colors.white : '#000'}
        //               p
        //               marginHorizontal={sizes.xs}>
        //               {t('change_password')}
        //             </Text>
        //           </Block>
        //           <Block align={locale === 'ar' ? 'flex-start' : 'flex-end'}>
        //             <Icon
        //               as={Ionicons}
        //               name={
        //                 locale === 'ar'
        //                   ? 'chevron-back'
        //                   : 'chevron-forward-outline'
        //               }
        //               size="7"
        //               color={isDark ? colors.white : colors.primary}
        //             />
        //           </Block>
        //         </Block>
        //       </Block>
        //     </Pressable>
        //   </Animatable.View>

        //   <Animatable.View duration={500} delay={300} animation={'fadeInRight'}>
        //     <Block
        //       card
        //       marginHorizontal={sizes.sm}
        //       marginVertical={sizes.xs}
        //       justify="space-between"
        //       style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
        //       <Block
        //         style={{
        //           flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
        //           alignItems: 'center',
        //         }}>
        //         <Icon
        //           as={Ionicons}
        //           name={isDark ? 'moon' : 'sunny'}
        //           size="6"
        //           color={isDark ? colors.white : colors.primary}
        //         />
        //         <Text
        //           color={isDark ? colors.white : '#000'}
        //           p
        //           marginHorizontal={sizes.xs}>
        //           {t('dark')}
        //         </Text>
        //       </Block>
        //       <Switch
        //         activeFillColor={isDark ? colors?.primary : colors.primary}
        //         inactiveFillColor={colors.gray}
        //         checked={isDark}
        //         onPress={(checked) => handleIsDark(checked)}
        //       />
        //     </Block>
        //   </Animatable.View>

        //   <Animatable.View duration={800} delay={300} animation={'fadeInRight'}>
        //     <Block
        //       card
        //       marginHorizontal={sizes.sm}
        //       marginVertical={sizes.xs}
        //       justify="space-between"
        //       style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
        //       <Block
        //         style={{
        //           flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
        //           alignItems: 'center',
        //         }}>
        //         <Icon
        //           as={Ionicons}
        //           name={'language-outline'}
        //           size="6"
        //           color={isDark ? colors.white : colors.primary}
        //         />
        //         <Text bold marginHorizontal={sizes.xs}>
        //           العربية
        //         </Text>
        //       </Block>

        //       <Switch
        //         activeFillColor={isDark ? colors?.primary : colors.primary}
        //         inactiveFillColor={colors.gray}
        //         checked={locale === 'ar'}
        //         onPress={(checked) => {
        //           checked ? setLocale('ar') : setLocale('en');
        //         }}
        //       />
        //     </Block>
        //   </Animatable.View>

        //   <Animatable.View
        //     duration={800}
        //     delay={500}
        //     animation={'fadeInUp'}
        //     style={{marginVertical: sizes.md}}>
        //     <MekyalLogo />
        //   </Animatable.View>
        // </ScrollView>
      )}
    </>
  );
};

export default ProfileData;
