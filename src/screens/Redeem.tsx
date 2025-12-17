import {Alert, TextInput, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Block, Button, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import CommonDataService, {
  customConfirmationWithTitle,
  getUserDetail,
  numberWithCommas,
  USERDATA_KEY,
} from '../services/common-data-service';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/core';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {format} from 'react-string-format';
import OTP from './OTP';
import uuid from 'react-native-uuid';
import DisableScreenshot from '../components/DisableScreenshot';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import SessionExpiry from './SessionExpiry';
import {OtpInput} from 'react-native-otp-entry';
import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';

import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectItem,
} from '@/components/ui/select';
import {ChevronDownIcon} from '@/components/ui/icon';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalBody,
} from '@/components/ui/modal';

const commonDataService = new CommonDataService();

const Redeem = ({route}) => {
  const navigation = useNavigation();
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const [data, setData] = useState([]);
  const {isDark} = useData();

  const [IBAN, setIBAN] = useState('');
  const [Bvalue, setBvalue] = useState();
  const [loading, setLoading] = useState(false);
  const {locale} = useTranslation();
  let cb = {label: t('SelectBank'), value: 0};

  const [fundId, setFundId] = useState(route?.params.fund_Id);
  const [accList, setAccountList] = useState([]);
  const [fundCode, setFundCode] = useState(route?.params.fund_Class_Id);

  const [fundDetail, setFundDetail] = useState();
  const [holdingAmountTxt, setHoldingAmountTxt] = useState('');
  const [unitNav, setUnitNav] = useState('');
  const [nextNavDate, setNextNavDate] = useState('');
  const [holdingAmount, setHoldingAmount] = useState(0);
  const [holdingUnits, setHoldingUnits] = useState('');
  const [dataset, setDataset] = useState({
    selectedFund: {},
    fund_Id: route.params.fund_Id ? route.params.fund_Id : 0,
    fund_Class_Code: route.params.fund_Class_Id
      ? route.params.fund_Class_Id
      : '',
    risk_Status: '',
    actionsheet: false,
    image_DocType: 0,
    image_Content: '',
    image_Ext: '',
    image_Name: '',
    subscription_Type: '',
    selectedFundName: '',
    selectedFundName_Ar: '',
    selectedClassName: '',
  });

  const [transDate, setTransDate] = useState('');
  const [currency, setCurrency] = useState('');
  const [initSubLimitAmt, setInitSubLimitAmt] = useState(0);
  const [addSubLimitAmt, setAddSubLimitAmt] = useState(0);
  const [initSubLimit, setInitSubLimit] = useState('');
  const [addSubLimit, setAddSubLimit] = useState('');
  const [agreeDisabled, setAgreeDisabled] = useState(false);
  const [agree, setAgree] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState();

  const [accountCurrency, setAccountCurrency] = useState('-');
  const [accountBalance, setAccountBalance] = useState(0);
  const [accountBuyingPower, setAccountBuyingPower] = useState(0);

  const [redUnit, setRedUnit] = useState('');
  const [redFee, setRedFee] = useState('');
  const [vatFee, setVatFee] = useState('');
  const [netAmount, setNetAmount] = useState('');

  const [warningMsg, setWarningMessage] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [openOTPModal, setOpenOTPModal] = useState(false);
  const [bRiskMsg, setBRiskMsg] = useState(false);
  const [riskMsg, setRiskMsg] = useState('');
  const [sessionId, setSessionId] = useState<string>(uuid.v4().toString());

  const [redeemTypeList, setRedeemTypeList] = useState([]);
  const [tradeByList, setTradeByList] = useState([]);
  const [redeemType, setRedeemType] = useState(0);
  const [tradeBy, setTradeBy] = useState(2);
  const [commaVal, setCommaVal] = useState({
    displayValue: null,
    actualNumberValue: null,
  });

  const [userOTP, setUserOTP] = useState('');
  const [countdown, setCountdown] = useState(true);
  const [counterKey, setCounterKey] = useState(0);
  const [sysConfig, setSysConfig] = useState({});

  const [redemptionData, setRedemptionData] = useState();

  // console.log(data.banks[0].Name);

  console.log(sysConfig);

  const loadFunds = () => {
    // setLoading(true);
    let funds = [];
    route?.params?.funds.forEach((item) => {
      funds.push({
        value: item.ID,
        code: item.CLASS_ID,
        label: item.NAME,
        risk: item.RISK,
        labelAR: item.NAME_AR ? item.NAME_AR : item.NAME,
        UnitClass: item?.UNIT_CLASS,
      });
    });

    route?.params?.funds
      .filter((item) => item.CLASS_ID === route.params.fund_Class_Id)
      ?.map((c) => {
        setDataset((x) => ({
          ...x,
          selectedFundName: c?.NAME,
          selectedFundName_Ar: c?.NAME_AR,
          selectedClassName: c?.UnitClass,
        }));
      });
    setData(funds);
  };

  const commaFormat = (event) => {
    const strNumber = event
      .replace(/[^0-9.]/g, '')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    const actualNumberValue = Number(strNumber.replace(/,/g, ''));

    setCommaVal({
      displayValue: strNumber,
      actualNumberValue: actualNumberValue,
    });
  };

  const loadDropdowns = () => {
    let _redeemType = [
      {
        value: 3,
        label: t('partial_redemption'),
      },
      {
        value: 4,
        label: t('total_redemption'),
      },
    ];
    setRedeemTypeList(_redeemType);
    let _tradeBy = [
      {
        value: 1,
        label: t('amount'),
      },
      {
        value: 2,
        label: t('units'),
      },
    ];
    setTradeByList(_tradeBy);
  };

  const loadSystemConfig = () => {
    commonDataService.systemConfig().then((res) => {
      setSysConfig(res?.data);
    });
  };

  useEffect(() => {
    loadSystemConfig();
    loadFundDetails(route?.params?.fund_Class_Id, route?.params?.fund_Id);
  }, []);

  useEffect(() => {
    loadDropdowns();
  }, [locale]);

  const timeDisplay = (remainingTime) => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  const loadFundDetails = (code, value) => {
    setFundId(value);
    setLoading(true);
    commonDataService
      .postRequest(
        'Client_Portal',
        'get_nav_holding_info',
        JSON.stringify([value?.toString(), code ? code.toString() : null]),
      )
      .then(
        (res) => {
          setLoading(false);
          setFundDetail(res.data);
          // console.log(res.data);
          let _fundDetail = res.data;
          let _holdingAmountTxt =
            _fundDetail &&
            _fundDetail.holding &&
            _fundDetail.holding.holding_amount
              ? numberWithCommas(_fundDetail.holding.holding_amount, 2)
              : '-';
          setHoldingAmountTxt(_holdingAmountTxt);
          setHoldingAmount(
            _fundDetail &&
              _fundDetail.holding &&
              _fundDetail.holding.holding_amount
              ? _fundDetail.holding.holding_amount
              : 0,
          );
          setHoldingUnits(
            _fundDetail &&
              _fundDetail.holding &&
              _fundDetail.holding.holding_units
              ? numberWithCommas(_fundDetail.holding.holding_units, 4)
              : '-',
          );
          setUnitNav(
            _fundDetail && _fundDetail.current_nav
              ? numberWithCommas(_fundDetail.current_nav, 4)
              : '-',
          );
          setTransDate(
            _fundDetail && _fundDetail.current_nav_date
              ? _fundDetail.current_nav_date
              : '-',
          );
          setNextNavDate(
            _fundDetail && _fundDetail.applicable_nav_date
              ? _fundDetail.applicable_nav_date
              : '-',
          );

          if (
            _fundDetail &&
            _fundDetail.fund_info &&
            _fundDetail.fund_info.length > 0
          ) {
            let fundInfo = _fundDetail.fund_info[0];
            setCurrency(fundInfo.PF06_CURRENCY);

            setInitSubLimitAmt(
              fundInfo && fundInfo.PF06_INITIAL_SUB_VALUE
                ? fundInfo.PF06_INITIAL_SUB_VALUE
                : 0,
            );
            setAddSubLimitAmt(
              fundInfo && fundInfo.PF06_MIN_SUB_VALUE
                ? fundInfo.PF06_MIN_SUB_VALUE
                : 0,
            );

            setAddSubLimit(
              initSubLimitAmt > 0 ? numberWithCommas(initSubLimitAmt, 2) : '-',
            );
            setAddSubLimit(
              addSubLimitAmt > 0 ? numberWithCommas(addSubLimitAmt, 2) : '-',
            );
          } else {
            setCurrency('-');
            setInitSubLimit('-');
            setAddSubLimit('-');
          }

          if (
            _fundDetail &&
            _fundDetail.cash_accounts &&
            _fundDetail.cash_accounts.length > 0
          ) {
            let list = [];
            _fundDetail.cash_accounts.forEach((element) => {
              list.push({
                value: element.ID,
                label: element.LABEL,
              });
            });
            setAccountList(list);

            loadAccountBalance(list[0].value);
          } else {
            setAccountCurrency('-');
            setAccountBalance(0);
            setAccountBuyingPower(0);
          }
        },
        (error) => {
          setLoading(false);
        },
      );
  };

  const messageModal = (fundName, fundNameAr, netAmount, currency) => {
    let warning_msg = '';
    if (locale == 'ar') {
      warning_msg = format(
        tradeBy === 2
          ? t('R_Redemption_Confirmation')
          : t('R_Redemption_Confirmation_am'),
        fundNameAr,
        netAmount,
      );
    } else {
      warning_msg = format(
        tradeBy === 2
          ? t('R_Redemption_Confirmation')
          : t('R_Redemption_Confirmation_am'),
        fundName,
        netAmount,
      );
    }

    setWarningMessage(warning_msg);
    setOpenModal(true); // 👈 This opens your modal
  };

  const loadAccountBalance = (accountId) => {
    setLoading(true);
    setSelectedAccount(accountId);
    if (accountId) {
      commonDataService
        .postRequest('Client_Portal', 'get_cash_acc_balance', accountId)
        .then(
          (res) => {
            setLoading(false);
            if (res.data && res.data.length > 0) {
              setAccountCurrency(res.data[0].CURRENCY);
              setRedemptionData(res.data[0]);
              setAccountBalance(
                res.data[0] && res.data[0].TOTAL_BALANCE
                  ? res.data[0].TOTAL_BALANCE
                  : 0,
              );
              setAccountBuyingPower(
                res.data[0] && res.data[0].BUYING_POWER
                  ? res.data[0].BUYING_POWER
                  : 0,
              );
            }
          },
          (error) => {
            setLoading(false);
          },
        );
    } else {
      setLoading(false);
      setAccountCurrency('-');
      setAccountBalance(0);
      setAccountBuyingPower(0);
    }
  };

  const redeemFund = async () => {
    setLoading(true);

    let userVal = await AsyncStorage.getItem(USERDATA_KEY);

    if (userVal) {
      let user = JSON.parse(userVal);
      let bValid = true;
      if (
        redeemType === 1 &&
        (commaVal?.actualNumberValue?.toString() === '' ||
          commaVal?.actualNumberValue?.toString() === '0')
      ) {
        bValid = false;
      }

      if (redeemType === 2 && (redUnit === '0' || redUnit === '')) {
        bValid = false;
      }
      setLoading(false);

      if (bValid) {
        if (parseFloat(holdingUnits?.replace(/,/g, '')) > 0) {
          let val = numberWithCommas(
            commaVal?.actualNumberValue?.toString(),
            '.2-2',
          );
          if (tradeBy === 2) {
            val = numberWithCommas(redUnit, 4);
          }

          checkLimit(val);
        } else {
          let msg = `${t('R_Holding_Error')}`;

          console.log(msg);

          Alert.alert(t('alert'), msg, [
            {
              text: t('ok'),
              style: 'default',
            },
          ]);
          return;
        }
      }
    }
  };

  const checkLimit = (val) => {
    let type: any;
    if (redeemType == 4) {
      type = 3;
    } else {
      if (tradeBy == 1) {
        type = 1;
      } else {
        type = 2;
      }
    }

    let _data = [
      fundId,
      tradeBy === 1
        ? commaVal?.actualNumberValue?.toString()
        : fundDetail?.holding?.holding_units,
      type,
      fundCode,
    ];

    setLoading(true);
    commonDataService
      .postRequest('Client_Portal', 'redeemLimitCheck', JSON.stringify(_data))
      .then((resLimit) => {
        setLoading(false);

        if (!resLimit.data.status) {
          console.log(resLimit.data);
          customConfirmationWithTitle(t, '', resLimit.data.msg, true, () => {});
          return;
        }

        // ✅ Success case
        let fund = data.find((x) => x.value === fundId);

        let warning_msg;
        if (tradeBy === 1) {
          warning_msg = format(
            t('R_Redemption_Confirmation_am'),
            fund.label,
            val,
          );
        } else {
          warning_msg = format(t('R_Redemption_Confirmation'), fund.label, val);
        }

        // Save warning message for later confirmation modal
        setWarningMessage(warning_msg);

        // ✅ If OTP enabled → open OTP modal
        if (
          sysConfig &&
          sysConfig.otp_enabled == 1 &&
          sysConfig.sms_enabled == 1
        ) {
          sendOTP();
        } else {
          // Otherwise, just open confirmation modal directly
          setOpenModal(true);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
      });
  };

  const sendOTP = async () => {
    console.log('send otp called');
    let user = await getUserDetail();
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
          setCounterKey((prev) => prev + 1);
          setOpenOTPModal(true);
        }
      });
  };

  const reSendOTP = async () => {
    let user = await getUserDetail();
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
          setCountdown(true);
          setCounterKey((prev) => prev + 1);
        } else {
          Alert.alert('', res.data.msg);
        }
      });
  };

  const saveConfirmedChanges = () => {
    setOpenModal(false);

    setLoading(true);
    commonDataService.getIPAddress().then(
      (res) => {
        commonDataService
          .postRequest(
            'Client_Portal',
            'redeem',
            JSON.stringify([
              fundId,
              redeemType.toString(),
              tradeBy.toString(),
              tradeBy === 1
                ? commaVal?.actualNumberValue?.toString()
                : holdingUnits,
              null, //selectedAccount
              res?.data?.IPv4,
              fundCode,
            ]),
          )
          .then(
            (subRes) => {
              console.log(subRes?.data);
              setLoading(false);
              if (subRes?.data?.status) {
                customConfirmationWithTitle(
                  t,
                  '',
                  subRes?.data?.msg,
                  true,
                  () => {
                    navigation.goBack();
                  },
                );
              } else {
                customConfirmationWithTitle(
                  t,
                  '',
                  subRes?.data?.msg,
                  true,
                  () => {},
                );
              }
            },
            (error) => {
              setLoading(false);
            },
          );
      },
      (error) => {
        setLoading(false);
      },
    );
  };

  const onReeemTypeChange = (value) => {
    setRedeemType(value);
    setTradeBy(value == 4 ? 2 : 1);
  };

  const reset = () => {
    setRedeemType(4);
    setTradeBy(2);
    setCommaVal({displayValue: null, actualNumberValue: null});
    setRedFee('');
    setNetAmount('');
    setRedUnit('');
    setHoldingUnits('');
  };

  useEffect(() => {
    loadDropdowns();
    loadFunds();
    //fetchBanks();
  }, []);

  const verifyOTP = async (code) => {
    if (!code) {
      Alert.alert('', t('otp_required'));
      return;
    }
    let user = await getUserDetail();
    commonDataService
      .verifyOTP(user.user_id, sessionId.toString(), code, '', '6')
      .then((res) => {
        if (res.data.status) {
          // Close OTP modal and open confirmation modal with the same warningMsg
          setOpenOTPModal(false);
          setOpenModal(true);
        } else {
          Alert.alert('', res.data.msg);
        }
      });
  };

  const cancelOTPCallBack = useCallback((event) => {
    setOpenOTPModal(false);
  }, []);

  return (
    <>
      {openOTPModal ? (
        <KeyboardAwareScrollView>
          {/* <View
            style={{
              backgroundColor: colors.gray,
              paddingTop: sizes.xl,
              justifyContent: 'center',
            }}>
            <Text h4 align="center">
              {t('SMS_OTP_Verification')}
            </Text>
            <View style={{alignItems: 'center', marginVertical: sizes.sm}}>
              {countdown ? (
                <CountdownCircleTimer
                  key={counterKey}
                  size={60}
                  isPlaying
                  duration={180}
                  onComplete={() => setCountdown(false)}
                  colors={['#004777', '#F7B801', '#A30000', '#A30000']}
                  colorsTime={[7, 5, 2, 0]}>
                  {({remainingTime}) => (
                    <Text>{`${Math.floor(remainingTime / 60)}:${(
                      remainingTime % 60
                    )
                      .toString()
                      .padStart(2, '0')}`}</Text>
                  )}
                </CountdownCircleTimer>
              ) : null}
            </View>

            <OtpInput
              numberOfDigits={6}
              onTextChange={(code) => setUserOTP(code)}
              onFilled={(code) => verifyOTP(code)}
              focusColor={colors.primary}
              theme={{
                pinCodeTextStyle: {color: colors.text},
                pinCodeContainerStyle: {borderRadius: 0},
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: sizes.sm,
              }}>
              <Button onPress={() => setOpenOTPModal(false)} width={100}>
                <Text>{t('Back')}</Text>
              </Button>
              {!countdown && (
                <Button onPress={reSendOTP} width={100}>
                  <Text>{t('Resend_SMS_OTP')}</Text>
                </Button>
              )}
              <Button onPress={() => verifyOTP(userOTP)} width={100}>
                <Text>{t('Verify')}</Text>
              </Button>
            </View>
          </View> */}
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
                        colors={['#004777', '#F7B801', '#A30000', '#A30000']}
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
                            reSendOTP();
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
                        onTextChange={(code) => setUserOTP(code)}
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
                          setOpenOTPModal(false);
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
                        onPress={() => verifyOTP(userOTP)}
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
        </KeyboardAwareScrollView>
      ) : (
        <>
          <DisableScreenshot />
          {/* <Header title={t('redeem')} /> */}
          <SessionExpiry />

          <KeyboardAwareScrollView>
            <>
              <Modal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                size="md">
                <ModalBackdrop />
                <ModalContent
                  style={{
                    backgroundColor: isDark ? colors.card : colors.white,
                    borderRadius: 0,
                    width: '90%',
                    maxWidth: 500,
                    alignSelf: 'center',
                    justifyContent: 'center',
                    marginVertical: 'auto',
                  }}>
                  <ModalBody style={{padding: 20}}>
                    <Text h4 center color={colors.text}>
                      {t('are_you_sure_redemption')}
                    </Text>
                    {bRiskMsg ? (
                      <Text center h5 danger>
                        {t('high_risk_detail')} {riskMsg}
                      </Text>
                    ) : null}
                    <Text
                      color={colors.text}
                      center
                      marginTop={5}
                      p
                      size={sizes.sm}>
                      {warningMsg}
                    </Text>
                    <View
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        justifyContent: 'center',
                        marginTop: 25,
                      }}>
                      <Button
                        onPress={() => {
                          setOpenModal(false);
                          setWarningMessage('');
                        }}
                        width={100}
                        style={{marginRight: 2, marginLeft: 5}}
                        color={'#ddd'}>
                        <Text bold primary color={'#444'}>
                          {t('cancel')}
                        </Text>
                      </Button>
                      <Button
                        onPress={() => {
                          saveConfirmedChanges();
                        }}
                        width={100}
                        style={{marginRight: 2, marginLeft: 5}}
                        color={'#DD6B55'}>
                        <Text bold primary color={'#fff'}>
                          {t('confirm')}
                        </Text>
                      </Button>
                    </View>
                  </ModalBody>
                </ModalContent>
              </Modal>

              <View style={{height: '100%'}}>
                <Block color={colors.background} align={'center'}>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      backgroundColor: isDark ? colors.black : '#d6dfe6',
                      width: '100%',
                    }}
                    paddingVertical={7}
                    marginTop={10}
                    paddingHorizontal={sizes.sm}>
                    <Text
                      h5
                      bold
                      color={isDark ? colors.white : colors.heading}>
                      {t('redemption_title')}
                    </Text>
                  </Block>
                </Block>
                <Block margin={sizes.sm}>
                  <View style={{}}>
                    <View>
                      <Block card>
                        <View>
                          <Select
                            selectedValue={
                              dataset?.fund_Class_Code || dataset?.fund_Id
                            }
                            onValueChange={(value) => {
                              // Try finding by code first (for fund_Class_Code scenario)
                              let selectedItem = data.find(
                                (item) => item.code === value,
                              );
                              let isByCode = true;

                              // If not found, try finding by value (for fund_Id scenario)
                              if (!selectedItem) {
                                selectedItem = data.find(
                                  (item) => item.value === value,
                                );
                                isByCode = false;
                              }

                              if (selectedItem) {
                                setDataset((c) => ({
                                  ...c,
                                  fund_Id: selectedItem.value,
                                  selectedFund: selectedItem,
                                  fund_Class_Code: selectedItem.code,
                                  selectedFundName: selectedItem?.label,
                                  selectedFundName_Ar: selectedItem?.labelAR,
                                }));
                                loadFundDetails(
                                  isByCode ? value : selectedItem.code,
                                  [selectedItem?.value],
                                );
                                setAgreeDisabled(true);
                                setAgree(false);
                              }
                            }}
                            isDisabled={true}>
                            <SelectTrigger
                              variant="outline"
                              size="md"
                              className="w-full rounded-none">
                              <SelectInput
                                placeholder={t('select_fund')}
                                value={
                                  data
                                    ? (() => {
                                        // Try finding by fund_Class_Code first
                                        let selectedItem =
                                          dataset?.fund_Class_Code
                                            ? data.find(
                                                (item) =>
                                                  item.code ===
                                                  dataset.fund_Class_Code,
                                              )
                                            : null;

                                        // If not found, try finding by fund_Id
                                        if (!selectedItem && dataset?.fund_Id) {
                                          selectedItem = data.find(
                                            (item) =>
                                              item.value === dataset.fund_Id,
                                          );
                                        }

                                        if (!selectedItem) return '';

                                        // If found by code, show label with UnitClass
                                        if (
                                          dataset?.fund_Class_Code &&
                                          selectedItem.code ===
                                            dataset.fund_Class_Code
                                        ) {
                                          const label =
                                            locale === 'ar'
                                              ? selectedItem.labelAR ||
                                                selectedItem.label
                                              : selectedItem.label;
                                          const unitClass =
                                            selectedItem.UnitClass || '';
                                          return `${label} - ${unitClass}`;
                                        }

                                        // If found by fund_Id, show only label
                                        return locale === 'ar'
                                          ? selectedItem.labelAR ||
                                              selectedItem.label
                                          : selectedItem.label;
                                      })()
                                    : ''
                                }
                              />
                              <SelectIcon
                                style={{marginLeft: 'auto'}}
                                className="mr-3"
                                as={ChevronDownIcon}
                              />
                            </SelectTrigger>

                            <SelectPortal>
                              <SelectBackdrop />
                              <SelectContent className="bg-[#d6dfe6]">
                                <SelectDragIndicatorWrapper>
                                  <SelectDragIndicator />
                                </SelectDragIndicatorWrapper>
                                {data?.map((item) => {
                                  // Show with UnitClass if fund_Class_Code exists, otherwise just label
                                  const showUnitClass =
                                    dataset?.fund_Class_Code;

                                  return (
                                    <SelectItem
                                      key={item.value}
                                      label={
                                        locale === 'ar'
                                          ? showUnitClass
                                            ? `${
                                                item.labelAR || item.label
                                              } - ${item?.UnitClass || ''}`
                                            : item.labelAR || item.label
                                          : showUnitClass
                                          ? `${item.label} - ${
                                              item?.UnitClass || ''
                                            }`
                                          : item.label
                                      }
                                      value={
                                        dataset?.fund_Class_Code
                                          ? item.code
                                          : item.value
                                      }
                                    />
                                  );
                                })}
                              </SelectContent>
                            </SelectPortal>
                          </Select>
                        </View>

                        <View style={{paddingTop: 2, paddingBottom: 5}}>
                          <Block
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                              marginLeft: sizes.sm,
                              marginRight: sizes.sm,
                            }}>
                            <Block>
                              <Text bold center>
                                {t('holding_amount_sub')}
                              </Text>
                              <Text center>{holdingAmountTxt}</Text>
                            </Block>

                            <Block>
                              <Text bold center>
                                {t('holding_units')}
                              </Text>
                              <Text center>{holdingUnits}</Text>
                            </Block>
                          </Block>
                        </View>
                        <View style={{paddingTop: 2, paddingBottom: 5}}>
                          <Block
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                              marginLeft: sizes.sm,
                              marginRight: sizes.sm,
                            }}>
                            <Block>
                              <Block
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <Block>
                                  <Text center bold>
                                    {t('previous_nav')}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text center bold>
                                    {t('next_nav_date_red')}
                                  </Text>
                                </Block>
                              </Block>

                              <Block
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <Block>
                                  <Text center center>
                                    {unitNav}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text center center>
                                    {nextNavDate}
                                  </Text>
                                </Block>
                              </Block>
                            </Block>
                          </Block>
                        </View>
                      </Block>
                      <Block card marginTop={10}>
                        <Block
                          style={{
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                          }}>
                          <Block>
                            <View>
                              <Text bold>{t('redemption_type')}</Text>
                              <Select
                                selectedValue={redeemType}
                                onValueChange={(value) =>
                                  onReeemTypeChange(value)
                                }>
                                <SelectTrigger
                                  variant="outline"
                                  size="md"
                                  className={`w-full rounded-none mt-1 ${
                                    locale === 'ar' ? 'text-right' : 'text-left'
                                  }`}>
                                  <SelectInput
                                    placeholder={t('selectType')}
                                    style={{color: colors.text}}
                                    value={
                                      redeemType && redeemTypeList
                                        ? (() => {
                                            const selectedItem =
                                              redeemTypeList.find(
                                                (item) =>
                                                  item.value === redeemType,
                                              );
                                            return selectedItem
                                              ? selectedItem.label
                                              : '';
                                          })()
                                        : ''
                                    }
                                  />
                                  <SelectIcon
                                    style={{marginLeft: 'auto'}}
                                    className="mr-3"
                                    as={ChevronDownIcon}
                                  />
                                </SelectTrigger>

                                <SelectPortal>
                                  <SelectBackdrop />
                                  <SelectContent>
                                    <SelectDragIndicatorWrapper>
                                      <SelectDragIndicator />
                                    </SelectDragIndicatorWrapper>
                                    {redeemTypeList?.map((item) => (
                                      <SelectItem
                                        key={item.value}
                                        label={item.label}
                                        value={item.value}
                                      />
                                    ))}
                                  </SelectContent>
                                </SelectPortal>
                              </Select>
                            </View>
                          </Block>
                          <Block>
                            <View
                              style={{
                                marginLeft: locale === 'ar' ? 0 : 5,
                                marginRight: locale === 'ar' ? 5 : 0,
                              }}>
                              <Text bold>{t('trade_by')}</Text>
                              <Select
                                selectedValue={tradeBy}
                                onValueChange={(value) =>
                                  loadAccountBalance(value)
                                }
                                isDisabled={true}>
                                <SelectTrigger
                                  variant="outline"
                                  size="md"
                                  className="w-full rounded-none mt-1">
                                  <SelectInput
                                    placeholder={t('selectType')}
                                    value={
                                      tradeBy && tradeByList
                                        ? (() => {
                                            const selectedItem =
                                              tradeByList.find(
                                                (item) =>
                                                  item.value === tradeBy,
                                              );
                                            return selectedItem
                                              ? selectedItem.label
                                              : '';
                                          })()
                                        : ''
                                    }
                                  />
                                  <SelectIcon
                                    style={{marginLeft: 'auto'}}
                                    className="mr-3"
                                    as={ChevronDownIcon}
                                  />
                                </SelectTrigger>

                                <SelectPortal>
                                  <SelectBackdrop />
                                  <SelectContent>
                                    <SelectDragIndicatorWrapper>
                                      <SelectDragIndicator />
                                    </SelectDragIndicatorWrapper>
                                    {tradeByList?.map((item) => (
                                      <SelectItem
                                        key={item.value}
                                        label={item.label}
                                        value={item.value}
                                      />
                                    ))}
                                  </SelectContent>
                                </SelectPortal>
                              </Select>
                            </View>
                          </Block>
                        </Block>

                        {redeemType != 0 ? (
                          tradeBy == 2 ? (
                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <Block marginTop={sizes.xs}>
                                <TextInput
                                  color={colors.text}
                                  placeholderTextColor={colors.text}
                                  returnKeyType="done"
                                  keyboardType="decimal-pad"
                                  placeholder=""
                                  value={holdingUnits}
                                  editable={false} // replaces disabled
                                  textAlign={locale === 'ar' ? 'right' : 'left'}
                                  onChangeText={(value) => {
                                    // Allow only numbers with max 4 decimals
                                    const formatted = value.replace(
                                      /[^0-9.]/g,
                                      '',
                                    );
                                    const match =
                                      formatted.match(/^\d*(\.?\d{0,4})?/);
                                    const finalValue = match ? match[0] : '';
                                    setRedUnit(finalValue);
                                  }}
                                  style={{
                                    marginBottom: 5,

                                    borderWidth: 1,
                                    borderColor: '#dedede',

                                    backgroundColor: colors.card,
                                    height: 40,
                                    paddingHorizontal: 10,
                                    color: colors.text,
                                  }}
                                />
                              </Block>
                            </Block>
                          ) : (
                            <>
                              <Text bold>{t('amount')}</Text>
                              <Block
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <Block>
                                  <TextInput
                                    color={colors.text}
                                    placeholderTextColor={colors.text}
                                    returnKeyType="done"
                                    keyboardType="decimal-pad"
                                    placeholder="0.00"
                                    value={
                                      commaVal?.displayValue?.toString() || ''
                                    }
                                    textAlign={
                                      locale === 'ar' ? 'right' : 'left'
                                    }
                                    onChangeText={(value) => {
                                      // Allow only numbers with max 2 decimals
                                      const formatted = value.replace(
                                        /[^0-9.]/g,
                                        '',
                                      );
                                      const match =
                                        formatted.match(/^\d*(\.?\d{0,2})?/);
                                      const finalValue = match ? match[0] : '';
                                      commaFormat(finalValue);
                                    }}
                                    style={{
                                      marginBottom: 5,
                                      marginRight: locale === 'ar' ? 0 : 5,
                                      marginLeft: locale === 'ar' ? 5 : 0,
                                      borderWidth: 1,
                                      borderColor: '#dedede',

                                      backgroundColor: colors.card,
                                      height: 40,
                                      paddingHorizontal: 10,
                                      color: colors.text,
                                    }}
                                  />
                                </Block>
                              </Block>
                            </>
                          )
                        ) : (
                          <></>
                        )}

                        <View
                          style={{
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                            justifyContent: 'flex-end',
                            marginVertical: sizes.sm,
                          }}>
                          <Button
                            onPress={() => {
                              reset();
                            }}
                            width={100}
                            style={{backgroundColor: '#d6dfe6'}}
                            color={'#d6dfe6'}>
                            <Text bold primary color={'#444'}>
                              {t('reset')}
                            </Text>
                          </Button>
                          <Button
                            onPress={() => {
                              const val =
                                tradeBy === 2
                                  ? holdingUnits
                                  : commaVal?.actualNumberValue?.toString();

                              checkLimit(val);
                            }}
                            disabled={
                              redeemType === 0
                                ? true
                                : tradeBy == 2
                                ? holdingUnits === '' ||
                                  parseInt(holdingUnits) === 0 ||
                                  holdingUnits == '-'
                                : commaVal?.actualNumberValue
                                ? commaVal?.actualNumberValue?.toString() === ''
                                : true ||
                                  parseInt(
                                    commaVal?.actualNumberValue?.toString(),
                                  ) < 1 ||
                                  loading
                            }
                            width={100}
                            style={{marginRight: 2, marginLeft: 5}}
                            color={'#e66462'}>
                            <Text bold primary color={'#fff'}>
                              {t('redeem')}
                            </Text>
                          </Button>
                        </View>
                      </Block>
                    </View>
                  </View>
                </Block>
              </View>
            </>
          </KeyboardAwareScrollView>
          {loading ? <Loading></Loading> : <></>}
        </>
      )}
    </>
  );
};

export default Redeem;
