import {
  Alert,
  ScrollView,
  View,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Block, Button, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import * as DocumentPicker from 'expo-document-picker';
import CommonDataService, {
  customConfirmationWithTitle,
  getUserDetail,
  numberWithCommas,
  USERDATA_KEY,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import Checkbox from 'expo-checkbox';
import {Ionicons} from '@expo/vector-icons';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/core';

import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalBody,
} from '@/components/ui/modal';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {format} from 'react-string-format';
import OTP from './OTP';
import uuid from 'react-native-uuid';
import SessionExpiry from './SessionExpiry';
import {StorageAccessFramework} from 'expo-file-system';

import OTPInputView from '@twotalltotems/react-native-otp-input';
import MekyalLogo from '../components/MekyalLogo';
import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';
import DisableScreenshot from '../components/DisableScreenshot';
import Header from '../components/Header';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {OtpInput} from 'react-native-otp-entry';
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

import {ChevronDownIcon, CircleIcon} from '@/components/ui/icon';

import {
  Radio,
  RadioGroup,
  RadioIcon,
  RadioIndicator,
  RadioLabel,
} from '@/components/ui/radio';

import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicatorWrapper,
  ActionsheetDragIndicator,
  ActionsheetItem,
  ActionsheetItemText,
} from '@/components/ui/actionsheet';

const commonDataService = new CommonDataService();

const Subscribe = ({route}) => {
  const navigation = useNavigation();
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const [data, setData] = useState([]);
  const [Bvalue, setBvalue] = useState();
  const [loading, setLoading] = useState(false);
  const {locale} = useTranslation();

  const {isDark} = useData();
  const [dataset, setDataset] = useState({
    selectedFund: {},
    fund_Id: route?.params?.fund_Id || 0,
    fund_Class_Code: route?.params?.fund_Class_Id || '',
    risk_Status: '',
    actionsheet: false,
    type: 0,
    content: '',
    extension: '',
    name: '',
    subscription_Type: '2',
    selectedFundName: '',
    selectedFundName_Ar: '',
    selectedClassName: '',
    selectedClassName_Ar: '',
  });

  let cb = {label: t('SelectBank'), value: 0};

  const [fundClassId, setFundId] = useState(
    route?.params?.fund_Class_Id || null,
  );

  const [accList, setAccountList] = useState([]);

  const [fundDetail, setFundDetail] = useState();

  console.log('asd', fundDetail?.fund_info?.[0]?.PF06_IBAN);
  const [holdingAmountTxt, setHoldingAmountTxt] = useState('');
  const [unitNav, setUnitNav] = useState('');
  const [nextNavDate, setNextNavDate] = useState('');
  const [holdingAmount, setHoldingAmount] = useState(0);
  const [holdingUnits, setHoldingUnits] = useState('');
  const [transDate, setTransDate] = useState('');
  const [currency, setCurrency] = useState('');
  const [initSubLimitAmt, setInitSubLimitAmt] = useState(0);
  const [addSubLimitAmt, setAddSubLimitAmt] = useState(0);
  const [initSubLimit, setInitSubLimit] = useState('');
  const [addSubLimit, setAddSubLimit] = useState('');
  const [agreeDisabled, setAgreeDisabled] = useState(true);

  const [agree, setAgree] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState();

  const [accountCurrency, setAccountCurrency] = useState('-');
  const [accountBalance, setAccountBalance] = useState(0);
  const [accountBuyingPower, setAccountBuyingPower] = useState(0);

  const [subFee, setSubFee] = useState('');
  const [vatFee, setVatFee] = useState('');
  const [netAmount, setNetAmount] = useState('');

  const [warningMsg, setWarningMessage] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [openOTPModal, setOpenOTPModal] = useState(false);

  const [sessionId, setSessionId] = useState(uuid.v4());
  const [userOTP, setUserOTP] = useState('');
  const [countdown, setCountdown] = useState(true);
  const [counterKey, setCounterKey] = useState(0);

  // console.log(data.banks[0].Name);
  const [sysConfig, setSysConfig] = useState({});
  const [subAmount, setSubAmount] = useState({
    displayValue: null,
    actualNumberValue: null,
    onSubmitStatus: false,
  });

  const loadSystemConfig = () => {
    commonDataService.systemConfig().then((res) => {
      setSysConfig(res?.data);
    });
  };

  const loadFunds = () => {
    let funds = [];

    // Add null check for route.params.funds
    if (route?.params?.funds) {
      route.params?.funds?.forEach((item) => {
        funds.push({
          value: item?.ID,
          code: item?.CLASS_ID,
          label: item?.NAME,
          risk: item?.RISK,
          labelAR: item?.NAME_AR ? item?.NAME_AR : item?.NAME,
          UnitClass: item?.UNIT_CLASS,
        });
      });

      const matchingFund = funds?.find(
        (item) => item?.code === route?.params?.fund_Class_Id,
      );
      if (matchingFund) {
        setDataset((c) => ({
          ...c,
          selectedFundName: matchingFund?.label,
          selectedFundName_Ar: matchingFund?.labelAR,
          selectedClassName: matchingFund?.UnitClass,
        }));
      }
    }

    setData(funds);
  };

  const validateSubscription = async () => {
    // debug helpers (remove after testing)
    console.log(
      'DEBUG validateSubscription dataset.selectedFund:',
      dataset?.selectedFund,
    );
    console.log(
      'DEBUG validateSubscription dataset.name (receipt):',
      dataset?.name,
    );
    console.log(
      'DEBUG holdingAmount, initAddLimits:',
      holdingAmount,
      initSubLimitAmt,
      addSubLimitAmt,
    );
    console.log('DEBUG subAmount state:', subAmount);

    // 1) blocked user check (same crm_status values as Angular)
    const user = await getUserDetail();
    if ([9, 30, 13, 26, 25, 32].includes(user?.crm_status)) {
      Alert.alert('', t('blocked_staus'));
      return false;
    }

    // 2) receipt uploaded: Angular checks sub_recipt?.name
    if (!dataset?.name) {
      Alert.alert(t('error'), t('document_upload'));
      return false;
    }

    // 3) totalAmount — be defensive about types/formatting
    const totalAmount = Number(subAmount?.actualNumberValue) || 0;

    // 4) fund selected check
    // NOTE: in Angular they check this.selectedFund?.value; in RN make sure dataset.selectedFund.value exists
    const selectedFundValue =
      dataset?.selectedFund?.value || dataset?.fund_Id || dataset?.selectedFund; // fallback attempts
    if (!selectedFundValue) {
      // clearer message than generic invalid_amount
      Alert.alert(t('error'), t('select_fund') || t('invalid_amount'));
      return false;
    }

    // 5) invalid amount check
    if (isNaN(totalAmount) || totalAmount <= 0) {
      Alert.alert(t('error'), t('invalid_amount'));
      return false;
    }

    // 6) initial/additional minimum checks
    if (Number(holdingAmount) === 0 && totalAmount < Number(initSubLimitAmt)) {
      const msg = `${t('MINIMUM_SUBSCRIPTION_LIMIT_1')} ${numberWithCommas(
        initSubLimitAmt,
        2,
      )} ${t('SAR')}`;
      Alert.alert('', msg);
      return false;
    }

    if (Number(holdingAmount) > 0 && totalAmount < Number(addSubLimitAmt)) {
      const msg = `${t('MINIMUM_SUBSCRIPTION_LIMIT_1')} ${numberWithCommas(
        addSubLimitAmt,
        2,
      )} ${t('SAR')}`;
      Alert.alert('', msg);
      return false;
    }

    // 7) fund exists in data (equivalent to fundList.find(x => x.ID === selectedFund.value))
    // your RN "data" array uses items like { value, code, label, risk, labelAR }
    const fund = data?.find(
      (x) => x?.value === selectedFundValue || x?.value === dataset?.fund_Id,
    );
    if (!fund) {
      Alert.alert(t('error'), t('fund_not_found'));
      return false;
    }

    // all good
    return true;
  };

  const showTnC = () => {
    setLoading(true);

    commonDataService
      .fundTNCRequest('Client_Portal', 'get_tnc', dataset?.fund_Id)
      .then(
        (res) => {
          try {
            setLoading(false);
            const fr = new FileReader();
            fr.onload = async () => {
              // const permissions = await StorageAccessFramework.requestDirectoryPermissionsAsync();
              // if (!permissions.granted) {
              //   return;
              // }
              let fund = data.find((x) => x.value === dataset?.fund_Id);
              let fileName = `${fund.label.split(' ').join('_')}.pdf`;
              let localPath = `${FileSystem.documentDirectory}${fileName}`;

              await FileSystem.writeAsStringAsync(
                localPath,
                fr.result.split(',')[1],
                {encoding: FileSystem.EncodingType.Base64},
              ).then(() => {
                setAgreeDisabled(false);

                navigation.navigate('PDFView', {
                  url: localPath,
                });
              });
            };
            fr.readAsDataURL(res.data);
          } catch (error) {
            console.log('Catch Error reading TNC file:', error);
          }
        },
        (error) => {
          console.log('Error fetching TNC:', JSON.stringify(error));
          setLoading(false);
        },
      );
  };

  const loadFundDetails = (classId, id) => {
    setFundId(classId);
    setLoading(true);

    commonDataService
      .postRequest(
        'Client_Portal',
        'get_nav_holding_info',
        JSON.stringify([id?.toString(), classId ? classId.toString() : null]),
      )
      .then(
        (res) => {
          setLoading(false);

          // Add null check for res.data
          if (!res?.data) {
            console.warn('No data received from API');
            return;
          }

          setFundDetail(res?.data);
          let _fundDetail = res?.data;

          // Safe access to nested properties
          let _holdingAmountTxt = _fundDetail?.holding?.holding_amount
            ? numberWithCommas(_fundDetail?.holding?.holding_amount, 2)
            : '-';

          setHoldingAmountTxt(_holdingAmountTxt);
          setHoldingAmount(_fundDetail?.holding?.holding_amount || 0);
          setHoldingUnits(
            _fundDetail?.holding?.holding_units
              ? numberWithCommas(_fundDetail?.holding?.holding_units, 4)
              : '-',
          );
          setUnitNav(
            _fundDetail?.current_nav
              ? numberWithCommas(_fundDetail?.current_nav, 4)
              : '-',
          );
          setTransDate(_fundDetail?.current_nav_date || '-');
          setNextNavDate(_fundDetail?.applicable_nav_date || '-');

          // Safe access to fund_info array
          if (
            _fundDetail?.fund_info &&
            Array?.isArray(_fundDetail?.fund_info) &&
            _fundDetail?.fund_info?.length > 0
          ) {
            let fundInfo = _fundDetail?.fund_info[0];
            setCurrency(fundInfo?.PF06_CURRENCY || '-');
            setInitSubLimitAmt(fundInfo?.PF06_INITIAL_SUB_VALUE || 0);
            setAddSubLimitAmt(fundInfo?.PF06_MIN_SUB_VALUE || 0);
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

          // Safe access to cash_accounts array
          if (
            _fundDetail?.cash_accounts &&
            Array?.isArray(_fundDetail?.cash_accounts) &&
            _fundDetail?.cash_accounts?.length > 0
          ) {
            let list = [];
            _fundDetail?.cash_accounts?.forEach((element) => {
              list?.push({
                value: element?.ID,
                label: element?.LABEL,
              });
            });
            setAccountList(list);
            loadAccountBalance(list[0]?.value);
          } else {
            setAccountCurrency('-');
            setAccountBalance(0);
            setAccountBuyingPower(0);
          }
        },
        (error) => {
          console.error('Error loading fund details:', error);
          setLoading(false);
        },
      );
  };

  const messageModal = (fundName, fundNameAr, netAmount, currency) => {
    let warning_msg = '';
    if (locale == 'ar') {
      warning_msg += format(
        t('subscription_confirmation'),
        fundNameAr + ' - ' + dataset?.selectedClassName,
        subAmount?.displayValue,
        currency,
      );
    } else {
      warning_msg += format(
        t('subscription_confirmation'),
        fundName + ' - ' + dataset?.selectedClassName,
        subAmount?.displayValue,
        currency,
      );
    }

    setWarningMessage(warning_msg);
  };

  const isLessThanTheMB = (fileSize: number, smallerThanSizeMB: number) => {
    const isOk = fileSize / 1024 / 1024 < smallerThanSizeMB;
    return isOk;
  };

  const getFileInfo = async (fileURI: string) => {
    const fileInfo = await FileSystem.getInfoAsync(fileURI);

    return fileInfo;
  };

  const pickImage = async (code) => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All, // allow all, we’ll validate
      allowsEditing: true,
      quality: 1,
      allowsMultipleSelection: false,
    });

    if (result?.canceled) return;

    const filename = result?.assets[0]?.uri?.substring(
      result?.assets[0]?.uri.lastIndexOf('/') + 1,
      result?.assets[0]?.uri.length,
    );

    const extension = filename.split('.').pop()?.toLowerCase(); // normalize

    if (['jpeg', 'jpg', 'png', 'pdf'].includes(extension)) {
      const b64 = await FileSystem.readAsStringAsync(result?.assets[0]?.uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const fileInfo = await getFileInfo(result?.assets[0]?.uri);

      const isLt15MB = isLessThanTheMB(fileInfo?.size, 1.5);
      if (!isLt15MB) {
        Alert.alert('Error', 'File Size must be less than 1.5MB', [
          {text: 'Close', style: 'cancel'},
        ]);
        return;
      } else {
        setDataset((c) => ({
          ...c,
          type: 69,
          content: b64,
          extension: extension,
          name: filename,
        }));
      }
    } else {
      Alert.alert('Error', 'Only JPEG, JPG, PNG and PDF are allowed.', [
        {text: 'Close', style: 'cancel'},
      ]);
    }

    setDataset((c) => ({
      ...c,
      actionsheet: false,
    }));
  };

  const _pickDocument = async (code) => {
    const pickerResult = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: false,
    });

    if (pickerResult?.canceled) return;

    const filename = pickerResult?.assets[0]?.name;
    const fileExtension = filename.split('.').pop()?.toLowerCase();

    const uri = FileSystem.documentDirectory + filename;

    await FileSystem.copyAsync({
      from: pickerResult?.assets[0]?.uri,
      to: uri,
    });

    if (['jpeg', 'jpg', 'png', 'pdf'].includes(fileExtension)) {
      const b64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      if (pickerResult?.assets[0]?.size < 1500000) {
        setDataset((c) => ({
          ...c,
          type: 69,
          content: b64,
          extension: fileExtension,
          name: filename,
        }));
      } else {
        Alert.alert('Error', 'File Size must be less than 1.5MB', [
          {text: 'Close', style: 'cancel'},
        ]);
      }
    } else {
      Alert.alert('Error', 'Only JPEG, JPG, PNG and PDF are allowed.', [
        {text: 'Close', style: 'cancel'},
      ]);
    }

    setDataset((c) => ({
      ...c,
      actionsheet: false,
    }));
  };

  const onUpload = async (docType) => {
    const files = e.files;
    for (let file of files) {
      const fileReader = new FileReader();

      fileReader.onload = function () {
        const [name, extension] = file.name.split(/\.(?=[^\.]+$)/); // handles file names with multiple dots

        if (docType === 69) {
          this.subscription_recipt = name;
        }

        this.sub_recipt = {
          type: docType,
          content: fileReader.result,
          extension,
          name,
        };
      }.bind(this); // bind 'this' to maintain the correct context

      fileReader.readAsDataURL(file);
    }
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
            if (res?.data && res?.data?.length > 0) {
              setAccountCurrency(res?.data[0]?.CURRENCY);
              setAccountBalance(
                res?.data[0] && res.data[0]?.TOTAL_BALANCE
                  ? res.data[0].TOTAL_BALANCE
                  : 0,
              );
              setAccountBuyingPower(
                res?.data[0] && res?.data[0]?.BUYING_POWER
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

  const reset = () => {
    setSubAmount({displayValue: null, actualNumberValue: null});
    setSubFee('');
    setVatFee('');
    setNetAmount('');
  };

  const commaFormat = (event) => {
    const strNumber = event
      .replace(/[^0-9.]/g, '')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    const actualNumberValue = Number(strNumber.replace(/,/g, ''));

    setSubAmount({
      displayValue: strNumber,
      actualNumberValue: actualNumberValue,
    });
  };

  const handleBlur = (event) => {
    const inputValue = event;
    const hasDecimal = inputValue?.includes('.');

    if (!hasDecimal) {
      const formattedValue = inputValue + '.00';
      commaFormat(formattedValue);
    }
  };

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
        '5',
      )
      .then((res) => {
        if (res.data.status) {
          setCounterKey((prevKey) => prevKey + 1);
          setOpenOTPModal(true);
        }
      });
  };

  const reSendOTP = async () => {
    let that = this;
    let user = await getUserDetail();
    //console.log(user);
    commonDataService
      .sendOTP(
        user.cr01_id,
        user.user_id,
        user.UserName,
        sessionId.toString(),
        '5',
      )
      .then((res) => {
        if (res.data.status) {
          setCountdown(true);

          setCounterKey((prevKey) => prevKey + 1);
        } else {
          alert(res.data.msg);
        }
      });
  };

  const saveConfirmedChanges = async () => {
    try {
      setOpenModal(false);
      setOpenOTPModal(false);
      setLoading(true);

      // Step 1: Get IP Address
      const ipRes = await commonDataService.getIPAddress();
      const ip = ipRes?.data;

      // Step 2: Prepare dataset
      const dataSet = [
        dataset?.fund_Id,
        subAmount?.actualNumberValue,
        ip,
        parseInt(dataset.subscription_Type),
        dataset?.fund_Class_Code,
      ];

      // Step 3: Call eligibility check
      const checkRes = await commonDataService.postRequest(
        'Client_Portal',
        'check_subscription_elgibility',
        JSON.stringify(dataSet),
      );

      if (checkRes?.data?.status && checkRes?.data?.value) {
        // Step 4: Prepare receipt dataset
        const reciptDataSet = [
          checkRes.data.value,
          dataset, // this is your uploaded doc/image
        ];

        console.log('Prepared receipt dataset:', checkRes.data.value);

        // Step 5: Post subscription receipt
        const reciptRes = await commonDataService.postReportRequest(
          'Client_Portal',
          'add_subscription_recipt',
          JSON.stringify(reciptDataSet),
        );

        setLoading(false);

        if (reciptRes?.data?.status) {
          Alert.alert(
            '',
            reciptRes.data.msg,
            [
              {
                text: t('ok'),
                onPress: () => navigation.goBack(),
              },
            ],
            {cancelable: false},
          );
        } else {
          Alert.alert('', reciptRes?.data?.msg);
        }
      } else {
        setLoading(false);
        Alert.alert('', checkRes?.data?.msg);
      }
    } catch (error) {
      console.error('Error in saveConfirmedChanges:', error);
      setLoading(false);
      Alert.alert('', 'Something went wrong');
    }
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

  useEffect(() => {
    loadFunds();
    loadSystemConfig();
    //fetchBanks();
  }, []);

  useEffect(() => {
    route?.params?.fund_Class_Id || route?.params?.fund_Id
      ? loadFundDetails(route?.params?.fund_Class_Id, route?.params?.fund_Id)
      : '';
  }, []);

  const verifyOTP = async (code) => {
    if (code === '') {
      Alert.alert('', t('otp_required'));
      return;
    }
    let user = await getUserDetail();
    commonDataService
      .verifyOTP(user.user_id, sessionId.toString(), code, '', '5')
      .then((res) => {
        if (res.data.status) {
          saveConfirmedChanges();
        } else {
          Alert.alert('', res.data.msg);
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

  return (
    <>
      <DisableScreenshot />
      {/* <Header title={t('subscribe')} /> */}

      <SessionExpiry></SessionExpiry>
      {openOTPModal ? (
        <KeyboardAwareScrollView>
          <View
            style={{
              backgroundColor: colors.gray,
              paddingTop: sizes.xl,
              justifyContent: 'center',
            }}>
            <View>
              <Text h4 color={'grey'} align="center">
                {t('SMS_OTP_Verification')}
              </Text>
            </View>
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
                      // <View>
                      //   <Button
                      //     onPress={() => {
                      //       //BIOOTP ? handleSMSOTP() : handleResendOTP();
                      //       //handleSMSOTP()
                      //       reSendOTP()
                      //     }}>
                      //     <Text color={colors.heading}>
                      //       {t('Resend_SMS_OTP')}
                      //     </Text>
                      //   </Button>
                      // </View>
                      <></>
                    )}
                  </View>
                  <View
                    style={{alignItems: 'center', justifyContent: 'center'}}>
                    {/* <OTPInputView
                      pinCount={6}
                      style={{width: '80%', height: 100}}
                      autoFocusOnLoad={false}
                      codeInputFieldStyle={styles.underlineStyleBase}
                      codeInputHighlightStyle={styles.underlineStyleHighLighted}
                      onCodeChanged={(code) => setUserOTP(code)}
                      onCodeFilled={(code) => {}}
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
                          setOpenModal(false);
                          setOpenOTPModal(false);
                          //setBIOOTP(false);
                        }}
                        width={100}
                        primary
                        marginVertical={sizes.sm}
                        marginHorizontal={sizes.sm}>
                        <Text bold primary color={'#fff'}>
                          {t('Back')}
                        </Text>
                      </Button>
                      {!countdown ? (
                        <Button
                          onPress={() => reSendOTP()}
                          width={100}
                          primary
                          marginVertical={sizes.sm}>
                          <Text bold primary color={'#fff'}>
                            {t('Resend_SMS_OTP')}
                          </Text>
                        </Button>
                      ) : (
                        <></>
                      )}
                      <Button
                        onPress={() => verifyOTP(userOTP)}
                        width={100}
                        primary
                        marginVertical={sizes.sm}
                        marginHorizontal={sizes.sm}>
                        <Text bold primary color={'#fff'}>
                          {t('Verify')}
                        </Text>
                      </Button>
                    </View>
                    {/* <View>
                    <Button onPress={handleResendOTP}>
                      <Text color={colors.heading}>
                        {t('Resend_SMS_OTP')}
                      </Text>
                    </Button>
                  </View> */}
                  </View>
                </View>
              </Block>
            </View>
          </View>
        </KeyboardAwareScrollView>
      ) : (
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
                <ModalBody style={{padding: 0}}>
                  <Text h4 center color={colors.text}>
                    {t('are_you_sure_subscription')}
                  </Text>

                  <Text center h5 danger>
                    {t('high_risk_detail')}
                    {locale === 'ar'
                      ? fundDetail?.fund_info?.[0]?.PF132_RISK_SEC
                      : fundDetail?.fund_info?.[0]?.PF132_RISK}
                  </Text>

                  <Text color={colors.text}>{warningMsg}</Text>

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
                        if (
                          sysConfig &&
                          sysConfig?.otp_enabled === 1 &&
                          sysConfig?.sms_enabled === 1
                        ) {
                          sendOTP();
                        } else {
                          saveConfirmedChanges();
                        }
                      }}
                      width={100}
                      style={{marginRight: 2, marginLeft: 5}}
                      color={colors.success}>
                      <Text bold primary color={'#fff'}>
                        {t('confirm')}
                      </Text>
                    </Button>
                  </View>
                </ModalBody>
              </ModalContent>
            </Modal>

            <View style={{}}>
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
                  <Text h5 bold color={isDark ? colors.white : colors.heading}>
                    {t('subscription_title')}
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
                                const showUnitClass = dataset?.fund_Class_Code;

                                return (
                                  <SelectItem
                                    key={item.value}
                                    label={
                                      locale === 'ar'
                                        ? showUnitClass
                                          ? `${item.labelAR || item.label} - ${
                                              item?.UnitClass || ''
                                            }`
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

                      <Block
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          marginLeft: sizes.sm,
                          marginRight: sizes.sm,
                        }}>
                        <Block>
                          <Text bold center>
                            {t('previous_nav')}
                          </Text>
                          <Text semibold center>
                            {unitNav ? unitNav : '-'}
                          </Text>
                        </Block>

                        <Block>
                          <Text bold center>
                            {t('next_nav_date_red')}
                          </Text>
                          <Text semibold center>
                            {nextNavDate ? nextNavDate : '-'}
                          </Text>
                        </Block>
                        {/* <Block>
                          <Text bold center>{t('currency')}</Text>
                          <Text semibold center>{currency}</Text>
                        </Block> */}
                      </Block>

                      <Block
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          marginLeft: sizes.sm,
                          marginRight: sizes.sm,
                        }}>
                        <Block>
                          <Text bold center>
                            {t('minimum_initial_subscription')}
                          </Text>
                          <Text
                            center
                            color={
                              subAmount?.onSubmitStatus
                                ? colors.danger
                                : colors.text
                            }
                            bold={subAmount?.onSubmitStatus ? true : false}>
                            {initSubLimitAmt
                              ? numberWithCommas(initSubLimitAmt, 2)
                              : '-'}
                          </Text>
                        </Block>

                        <Block>
                          <Text bold center>
                            {t('minimum_additional_subscription')}
                          </Text>
                          <Text center>
                            {addSubLimitAmt
                              ? numberWithCommas(addSubLimitAmt, 2)
                              : '-'}
                          </Text>
                        </Block>
                        {/* <Block>
                          <Text bold center>{t('currency')}</Text>
                          <Text semibold center>{currency}</Text>
                        </Block> */}
                      </Block>

                      <Text bold>{t('currency')}</Text>

                      <TextInput
                        editable={false}
                        value={
                          locale === 'ar'
                            ? fundDetail?.fund_info?.[0]?.CURRENCY_SEC
                            : fundDetail?.fund_info?.[0]?.PF06_CURRENCY
                        }
                        style={{
                          borderWidth: 1,
                          borderColor: '#dedede',
                          height: 40,
                          color: colors.text,
                          paddingHorizontal: 8,
                        }}
                      />

                      <Text marginTop={sizes.s} bold>
                        {t('fundIBAN')}
                      </Text>

                      <TextInput
                        editable={false}
                        value={fundDetail?.fund_info?.[0]?.PF06_IBAN}
                        style={{
                          borderWidth: 1,
                          borderColor: '#dedede',
                          height: 40,
                          color: colors.text,
                          paddingHorizontal: 8,
                        }}
                      />
                    </Block>

                    <Block card marginTop={10}>
                      <Block
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                        }}>
                        <Block>
                          <Text bold>{t('sub_amount_')}</Text>
                          <TextInput
                            returnKeyType="done"
                            keyboardType="decimal-pad"
                            placeholder="0.00"
                            value={
                              subAmount?.displayValue
                                ? subAmount?.displayValue?.toString()
                                : ''
                            }
                            placeholderTextColor={colors.text}
                            onChangeText={(value) => {
                              // Allow only numbers with max 2 decimals
                              const formatted = value.replace(/[^0-9.]/g, ''); // remove non-numeric
                              const match =
                                formatted.match(/^\d*(\.?\d{0,2})?/);
                              const finalValue = match ? match[0] : '';
                              commaFormat(finalValue);
                            }}
                            onBlur={() => {
                              handleBlur(subAmount?.displayValue);
                            }}
                            style={{
                              color: colors.text,
                              textAlign: locale === 'ar' ? 'right' : 'left',
                              marginBottom: 5,
                              marginRight: locale === 'ar' ? 0 : 5,
                              marginLeft: locale === 'ar' ? 5 : 0,
                              borderWidth: 1,
                              borderColor:
                                subAmount?.actualNumberValue === '' ||
                                parseInt(subAmount?.actualNumberValue) === 0
                                  ? colors.danger
                                  : '#dedede',

                              height: 40,
                              paddingHorizontal: 8,
                            }}
                          />
                        </Block>
                      </Block>

                      <View
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          alignItems: 'center',
                        }}>
                        <Actionsheet
                          isOpen={dataset?.actionsheet}
                          onClose={() =>
                            setDataset((x) => ({...x, actionsheet: false}))
                          }>
                          <ActionsheetBackdrop />
                          <ActionsheetContent>
                            <ActionsheetDragIndicatorWrapper>
                              <ActionsheetDragIndicator />
                            </ActionsheetDragIndicatorWrapper>

                            <ActionsheetItem onPress={() => pickImage(63)}>
                              <Ionicons
                                name="image"
                                size={24}
                                color={colors.icon}
                                style={{marginRight: 10}}
                              />
                              <ActionsheetItemText>
                                <Text color={colors.text}>Media</Text>
                              </ActionsheetItemText>
                            </ActionsheetItem>

                            <ActionsheetItem
                              onPress={() => _pickDocument(63)}
                              style={{
                                backgroundColor: isDark
                                  ? colors.card
                                  : colors.white,
                              }}>
                              <Ionicons
                                name="document"
                                size={24}
                                color={colors.icon}
                                style={{marginRight: 10}}
                              />
                              <ActionsheetItemText>
                                <Text color={colors.text}>Files</Text>
                              </ActionsheetItemText>
                            </ActionsheetItem>
                          </ActionsheetContent>
                        </Actionsheet>
                        <View
                          style={{
                            width: '60%',
                            alignItems:
                              locale != 'ar' ? 'flex-start' : 'flex-end',
                          }}>
                          <Button
                            onPress={() => {
                              setDataset((x) => ({...x, actionsheet: true}));
                              // onUpload();
                            }}
                            width={100}
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}
                            color={colors.primary}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}>
                              {/* <Icon
                                as={<Ionicons name={'add-outline'} />}
                                color={colors.white}
                                size="sm"
                              /> */}
                              <Ionicons
                                name={'add-outline'}
                                size={16}
                                color={'#fff'}
                              />
                              <Text bold primary color={'#fff'}>
                                {t('select')}
                              </Text>
                            </View>
                          </Button>

                          {dataset?.name ? (
                            <Text size={8}>{dataset?.name}</Text>
                          ) : (
                            <Text danger size={10}>
                              {t('required')}
                            </Text>
                          )}
                        </View>
                        <View>
                          <RadioGroup
                            value={dataset?.subscription_Type}
                            onChange={(value) => {
                              setDataset((x) => ({
                                ...x,
                                subscription_Type: value,
                              }));
                            }}>
                            <View style={{width: '100%'}}>
                              <Radio
                                value="2"
                                size="md"
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <RadioIndicator>
                                  <RadioIcon as={CircleIcon} />
                                </RadioIndicator>
                                <RadioLabel>
                                  <Text>{t('inclusive')}</Text>
                                </RadioLabel>
                              </Radio>

                              <Radio
                                value="1"
                                size="md"
                                style={{
                                  marginTop: sizes.xs,
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <RadioIndicator>
                                  <RadioIcon as={CircleIcon} />
                                </RadioIndicator>
                                <RadioLabel>
                                  <Text>{t('exclusive')}</Text>
                                </RadioLabel>
                              </Radio>
                            </View>
                          </RadioGroup>
                        </View>
                      </View>

                      <Block
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          marginTop: 5,
                        }}
                        flex={0}
                        align="center">
                        <Text paddingRight={sizes.s}>
                          <Text
                            bold
                            style={{
                              textDecorationStyle: 'solid',
                              textDecorationLine: 'underline',
                              textDecorationColor: '#444',
                              lineHeight: 2,
                            }}
                            onPress={() => {
                              showTnC();
                            }}>
                            {t('click_here')}{' '}
                          </Text>
                          {t('tnc_1')}
                        </Text>
                      </Block>

                      <Block
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          marginTop: 5,
                        }}
                        flex={0}>
                        <Checkbox
                          disabled={agreeDisabled}
                          // onPress={(value) => handleChange({agreed: value})}
                          value={agree}
                          color={colors.primary}
                          onValueChange={() => {
                            agree ? setAgree(false) : setAgree(true);
                          }}></Checkbox>
                        <Text marginLeft={5} marginRight={5} align="left">
                          {t('tnc_2')}
                        </Text>
                      </Block>

                      <View
                        style={{
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          justifyContent: 'flex-end',
                          marginVertical: sizes.sm,
                          marginLeft: sizes.sm,
                          marginRight: sizes.sm,
                        }}>
                        <Button
                          onPress={() => {
                            reset();
                          }}
                          width={100}
                          style={{backgroundColor: '#d6dfe6'}}
                          color={'#ddd'}>
                          <Text bold primary color={'#444'}>
                            {t('reset')}
                          </Text>
                        </Button>
                        <Button
                          onPress={async () => {
                            const valid = await validateSubscription();
                            if (!valid) return;

                            // keep the existing onSubmitStatus logic (for UI)
                            setSubAmount((c) => ({
                              ...c,
                              onSubmitStatus:
                                parseFloat(subAmount?.actualNumberValue) >=
                                initSubLimitAmt
                                  ? false
                                  : true,
                            }));

                            // show message & open modal (same as before)
                            messageModal(
                              dataset?.selectedFundName,
                              dataset?.selectedFundName_Ar,
                              netAmount,
                              currency,
                            );
                            setOpenModal(true);
                          }}
                          disabled={
                            dataset?.name &&
                            agree &&
                            subAmount?.actualNumberValue
                              ? parseFloat(subAmount?.actualNumberValue) <
                                  initSubLimitAmt &&
                                parseInt(
                                  subAmount?.actualNumberValue
                                    ? subAmount?.actualNumberValue
                                    : 0,
                                ) <= 0
                              : true
                          }
                          width={100}
                          style={{marginRight: 2, marginLeft: 5}}
                          color={colors.success}>
                          <Text bold primary color={colors.white}>
                            {t('subscribe')}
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
      )}

      {loading ? <Loading /> : <></>}
    </>
  );
};

export default Subscribe;
