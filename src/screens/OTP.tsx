import React, {useEffect, useRef, useState} from 'react';
import {Platform, StatusBar, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import {Block, Button, Input, Image, Text} from '../components/';
import {ScrollView} from 'react-native-gesture-handler';
import {useData, useTheme, useTranslation} from '../hooks/';
import axios from 'axios';
import CommonDataService, {
  customConfirmationWithTitle,
  getUserDetail,
} from '../services/common-data-service';

const commonDataService = new CommonDataService();

const OTP = ({sessionId, verifyFnCallBack, cancelFnCallback}) => {
  const {assets, colors, fonts, gradients, sizes} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [bReset, setReset] = useState(false);
  const [userOTP, setUserOTP] = useState('');
  const [otpError, setOTPError] = useState('');
  const [otpTime, setOTPTime] = useState(300000);
  const [otpTimeLeft, setOTPTimeLeft] = useState(300000);

  //const [timer, setTimer] = useState();

  let myInterval = null;
  let timer = 300000;
  const startTimer = () => {
    setReset(false);
    // this.otpTimeLeft = this.otpTime;
    //setOTPTimeLeft(otpTime);
    timer = 300000;
    setOTPTimeLeft(timer);
    setUserOTP('');

    myInterval = setInterval(() => {
      countDown();
    }, 1000);
  };

  const countDown = () => {
    if (timer > 0) {
      timer = timer - 1000;
      setOTPTimeLeft(timer);
    } else {
      clearInterval(myInterval);
      setReset(true);
    }
  };

  const verifyOTP = async () => {
    if (userOTP === '') {
      customConfirmationWithTitle(t, '', t('otp_required'), true, () => {});
      return;
    }
    let user = await getUserDetail();
    commonDataService
      .verifyOTP(user.user_id, sessionId, userOTP, '', '6')
      .then((res) => {
        if (res.data.status) {
          verifyFnCallBack(true);
        } else {
          customConfirmationWithTitle(t, '', res.data.msg, true, () => {});
        }
      });
  };

  useEffect(() => {
    startTimer();
  }, []);

  const sendOTP = async () => {
    let that = this;
    let user = await getUserDetail();
    //console.log(user);
    commonDataService
      .sendOTP(
        user.cr01_id,
        user.user_id,
        user.UserName,
        sessionId.toString(),
        '6',
      )
      .then((res) => {
        if (res.data.status) {
          startTimer();
        }
      });
  };

  const handleOTP = () => {
    axios
      .post('http://172.16.16.92:7583/api/accounts/login', {
        OTP,
      })
      .then((res) => {
        res.data.Status === 1 ? console.log(res) : errorToast();
      });
  };

  const millisToMinutesAndSeconds = () => {
    let millis = otpTimeLeft;
    var minutes = Math.floor(millis / 60000);
    var seconds = (millis % 60000) / 1000;
    return minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
  };

  return (
    <ScrollView>
      <View
        style={{
          paddingTop: 15,
        }}>
        <Block>
          <View>
            <Text h5>{t('sms_otp_desc')}</Text>
          </View>
          <View>
            <View>
              <Input
                textAlign="center"
                maxLength={6}
                autoFocus
                keyboardType="decimal-pad"
                autoCapitalize="none"
                onChangeText={(value) => {
                  setUserOTP(value);
                }}
                marginTop={5}
              />
              {!bReset ? (
                <Text>
                  {t('Your_OTP_Will_Expire_In')} {millisToMinutesAndSeconds()}
                </Text>
              ) : (
                <></>
              )}
              <View style={{flexDirection: 'row'}}>
                {!bReset ? (
                  <Button
                    width={100}
                    primary
                    marginVertical={sizes.sm}
                    onPress={() => {
                      verifyOTP();
                    }}>
                    <Text bold primary transform="uppercase" color={'#fff'}>
                      {t('verify')}
                    </Text>
                  </Button>
                ) : (
                  <Button
                    width={100}
                    primary
                    marginVertical={sizes.sm}
                    onPress={() => {
                      sendOTP();
                    }}>
                    <Text bold primary transform="uppercase" color={'#fff'}>
                      {t('resend')}
                    </Text>
                  </Button>
                )}
                <Button
                  onPress={() => {
                    cancelFnCallback();
                  }}
                  width={100}
                  color={'#d6dfe6'}
                  marginVertical={sizes.sm}
                  style={{marginLeft: 5, marginRight: 5}}>
                  <Text bold primary transform="uppercase" color={'#fff'}>
                    {t('cancel')}
                  </Text>
                </Button>
              </View>
            </View>
          </View>
        </Block>
      </View>
    </ScrollView>
  );
};

export default OTP;
