import {View, ScrollView, StyleSheet, Alert} from 'react-native';
import React, {useState} from 'react';
import {Block, Button, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks/';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import Loading from '../components/Loading';
import MekyalLogo from '../components/MekyalLogo';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import {useNavigation} from '@react-navigation/core';

const CreateExistingUserPin = ({route}) => {
  const {token} = useData();
  const [loading, setLoading] = useState(false);
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const {Id} = route.params;
  const [PIN, setPIN] = useState();
  const commonDataService = new CommonDataService();
  const navigation = useNavigation();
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

  const handleCreatePIN = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.CREATE_PIN, {
        userId: Id,
        pin: PIN,
      })

      .then((res) => {
      
        setLoading(false);
       

        res.data.Status === 1
          ? navigation.navigate('Home')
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
      {loading ? (
        <Loading />
      ) : (
        <ScrollView
          contentContainerStyle={{
            justifyContent: 'center',
            alignItems: 'center',
            flexGrow: 1,
          }}>
          <View style={{backgroundColor: colors.background}}>
            <View>
              <Text h4 color={'grey'} align="center">
                {t('CreatePin')}
              </Text>
            </View>
            <View style={{flex: 0.2, marginHorizontal: sizes.sm}}>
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
                            onPress={() => handleCreatePIN()}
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
                              {t('Next')}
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
      )}
    </>
  );
};

export default CreateExistingUserPin;
