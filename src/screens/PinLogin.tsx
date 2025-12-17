import {View, ScrollView, StyleSheet, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import Loading from '../components/Loading';
import {Block, Button, Text} from '../components';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import {useData, useTheme, useTranslation} from '../hooks/';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import {useNavigation} from '@react-navigation/core';
import MekyalLogo from '../components/MekyalLogo';

const PinLogin = () => {
  const commonDataService = new CommonDataService();
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [PIN, setPIN] = useState();
  const {token, setToken} = useData();
  const {role, setRole} = useData();
  const {firstName, setFirstName} = useData();
  const {id, setId} = useData();
  console.log(String(PIN).length);
  let newdata;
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

  const [DBID, setDBID] = useState();

  let DBID_KEY = 'DBID_KEY';

  const getData = async () => {
    try {
      let ID = await AsyncStorage.getItem(DBID_KEY);
      if (ID !== null) {
        console.log('Screen ID:' + ID);
        setDBID(ID);
      }
    } catch (e) {
      // error reading value
    }
  };

  console.log('LOGIN ID:' + DBID);

  const handlePINLogin = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.VALIDATE_MPIN, {
        userId: DBID,
        pin: PIN,
      })

      .then((res) => {
        console.log(res);
        setLoading(false);

        res.data.Status === 1
          ? ((newdata = JSON.parse(res.data.Content)),
            setFirstName(newdata?.FirstName),
            setToken(newdata?.Token),
            setRole(newdata?.Role),
            setId(newdata?.IdentityNumber),
            setDBID(newdata?.Id),
            navigation.navigate('Home'))
          : Alert.alert(t('Error'), t('InvalidPinCode'), [
              {
                text: 'Close',
                style: 'cancel',
              },
            ]);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <ScrollView>
          <View
            style={{
              backgroundColor: colors.background,
              marginTop: sizes.padding,
            }}>
            <View>
              <MekyalLogo />
            </View>
            <View>
              <Text h4 color={'grey'} marginTop={sizes.sm} align="center">
                {t('SigninPin')}
              </Text>
            </View>
            <View style={{flex: 0.2}}>
              <Block marginTop={sizes.sm}>
                {/* <View style={{margin: sizes.sm}}>
              <Text semibold>Create a 4 digit PIN</Text>
            </View> */}
                <View>
                  <View
                    style={{
                      marginTop: sizes.sm,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <OTPInputView
                      secureTextEntry
                      style={{width: '80%', height: 100}}
                      pinCount={4}
                      autoFocusOnLoad={false}
                      codeInputFieldStyle={styles.underlineStyleBase}
                      codeInputHighlightStyle={styles.underlineStyleHighLighted}
                      onCodeChanged={(code) => setPIN(code)}
                      //   onCodeFilled={(code) => {
                      //     handleOtp(code);
                      //   }}
                    />

                    <View
                      style={{flexDirection: 'row', justifyContent: 'center'}}>
                      {loading === false ? (
                        <>
                          {/* <Button
                        onPress={() => navigation.navigate('Sign Up 1')}
                        radius={100}
                        width={'30%'}
                        primary
                        marginVertical={sizes.sm}
                        marginHorizontal={sizes.sm}>
                        <Text bold primary transform="uppercase" color={'#fff'}>
                          {t('Back')}
                        </Text>
                      </Button> */}
                          <Button
                            disabled={String(PIN).length < 4}
                            onPress={() => handlePINLogin()}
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
                              {t('Sign_In')}
                            </Text>
                          </Button>
                        </>
                      ) : (
                        <Loading />
                      )}
                    </View>
                    <View>
                      <Button onPress={() => navigation.navigate('Sign In')}>
                        <Text>{t('SignInWith')}</Text>
                      </Button>
                    </View>
                  </View>
                </View>
              </Block>
            </View>
          </View>
        </ScrollView>
      )}
    </>
  );
};

export default PinLogin;
