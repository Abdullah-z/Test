// import {Alert, ScrollView, View, StyleSheet} from 'react-native';
// import React, {useCallback, useEffect, useState} from 'react';
// import {Block, Button, Text} from '../components';
// import {useData, useTheme, useTranslation} from '../hooks';
// import CommonDataService, {
//   customConfirmationWithTitle,
//   getUserDetail,
//   numberWithCommas,
// } from '../services/common-data-service';
// import {SERVICE_ROUTE} from '../services/endpoints';
// import uuid from 'react-native-uuid';
// import {
//   CheckIcon,
//   FormControl,
//   Box,
//   Center,
//   NativeBaseProvider,
//   Select,
//   WarningOutlineIcon,
//   Input,
//   Modal,
// } from 'native-base';
// import Loading from '../components/Loading';
// import OTP from './OTP';
// import {format} from 'react-string-format';
// import {useNavigation} from '@react-navigation/native';

// import OTPInputView from '@twotalltotems/react-native-otp-input';
// import MekyalLogo from '../components/MekyalLogo';
// import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';
// import DisableScreenshot from '../components/DisableScreenshot';

// const commonDataService = new CommonDataService();

// const Withdraw = () => {
//   const navigation = useNavigation();
//   const {colors, sizes} = useTheme();
//   const {t} = useTranslation();
//   const [data, setData] = useState([]);
//   const [cashAccList, setCashAccountList] = useState([]);
//   const [IBAN, setIBAN] = useState('');
//   const [Bvalue, setBvalue] = useState();
//   const [loading, setLoading] = useState(false);
//   const {locale} = useTranslation();
//   let cb = {label: t('SelectBank'), value: 0};

//   const [iAccountId, setIAccountId] = useState(0);
//   const [iBalance, setIBalance] = useState(0.0);
//   const [cashAccount, setCashAccount] = useState('');
//   // const [amount, setAmount] = useState('');
//   const [comments, setComments] = useState('');
//   const [sysConfig, setSysConfig] = useState({});

//   const [sessionId, setSessionId] = useState(uuid.v4());
//   const [openOTPModal, setOpenOTPModal] = useState(false);

//   const [warningMsg, setWarningMessage] = useState('');
//   const [openModal, setOpenModal] = useState(false);

//   const [userOTP, setUserOTP] = useState('');
//   const [countdown, setCountdown] = useState(true);
//   const [counterKey, setCounterKey] = useState(0);
//   const [value, setValue] = React.useState(null);

//   // console.log(data.banks[0].Name);

//   const [amount, setAmount] = useState({
//     displayValue: null,
//     actualNumberValue: null,
//   });

//   const commaFormat = (event) => {
//     const strNumber = event
//       .replace(/[^0-9.]/g, '')
//       .replace(/\B(?=(\d{3})+(?!\d))/g, ',');

//     const actualNumberValue = Number(strNumber.replace(/,/g, ''));

//     setAmount({
//       displayValue: strNumber,
//       actualNumberValue: actualNumberValue,
//     });
//   };

//   const handleBlur = (event) => {
//     const inputValue = event;
//     const hasDecimal = inputValue?.includes('.');

//     if (!hasDecimal) {
//       const formattedValue = inputValue + '.00';
//       commaFormat(formattedValue);
//     }
//   };

//   const loadInvestmentAccounts = () => {
//     setLoading(true);
//     commonDataService
//       .postRequest('Client_Portal', 'get_client_accounts', '')
//       .then(
//         (res) => {
//           setData(res.data.from);
//           setCashAccountList(res.data.to);
//           if (res.data.from && res.data.from.length > 0) {
//             loadInvestmentAccountBalance(res.data.from[0].ID);
//           }
//           //setLoading(false);
//           // this.cAccountList = res.to;
//           // if (this.accountList.length > 0) {
//           //   this.selectedInvAccount = this.accountList[0];
//           //   this.loadInvestmentAccountBalance();
//           // }
//           // if (this.cAccountList.length > 0) {
//           //   this.selectedAccount = this.cAccountList[0];
//           // }
//         },
//         (error) => {
//           setLoading(false);
//         },
//       );
//   };

//   const withdrawCash = async () => {
//     let user = await getUserDetail();
//     if (
//       user.crm_status == 9 ||
//       user.crm_status == 30 ||
//       user.crm_status == 13 ||
//       user.crm_status == 26 ||
//       user.crm_status == 25 ||
//       user.crm_status == 32
//     ) {
//       let msg = `${t('blocked_staus')}`;
//       customConfirmationWithTitle(t, '', msg, true, () => {});
//       return;
//     }
//     let invAccount = data.find((x) => x.ID === iAccountId);
//     let cashAcc = cashAccList.find((x) => x.ID === cashAccount);
//     if (invAccount.CURRENCY != cashAcc.CURRENCY) {
//       customConfirmationWithTitle(
//         t,
//         t('error'),
//         t('err_withdrawal'),
//         true,
//         () => {},
//       );
//       return;
//     }

//     if (
//       amount?.actualNumberValue &&
//       parseFloat(amount?.actualNumberValue) > iBalance
//     ) {
//       let msg = `${t('withdrawal_limit')} ${t(
//         cashAcc.CURRENCY,
//       )} ${numberWithCommas(iBalance, 2)} `;
//       customConfirmationWithTitle(t, '', msg, true, () => {});
//       return;
//     }

//     if (
//       sysConfig &&
//       sysConfig.otp_enabled === 1 &&
//       sysConfig.sms_enabled === 1
//     ) {
//       sendOTP();
//     } else {
//       setWarningMessage(
//         format(
//           t('withdrawal_Confirmation'),
//           numberWithCommas(amount?.actualNumberValue, 2) +
//             ' ' +
//             cashAcc.CURRENCY,
//         ),
//       );
//       setOpenModal(true);
//     }
//   };

//   const sendOTP = async () => {
//     let that = this;
//     let user = await getUserDetail();
//     //console.log(user);
//     commonDataService
//       .sendOTP(
//         user.cr01_id,
//         user.user_id,
//         user.UserName,
//         sessionId.toString(),
//         '4',
//       )
//       .then((res) => {
//         if (res.data.status) {
//           setOpenOTPModal(true);
//         }
//       });
//   };

//   const verifyOTPCallBack = useCallback((event) => {
//     console.log('verify ', event);
//     setOpenOTPModal(false);
//     setOpenModal(true);
//   }, []);

//   const cancelOTPCallBack = useCallback((event) => {
//     setOpenOTPModal(false);
//   }, []);

//   const loadInvestmentAccountBalance = (id) => {
//     if (id) {
//       setLoading(true);
//       setIAccountId(id);
//       commonDataService
//         .postRequest('Client_Portal', 'get_cash_acc_balance', "'" + id + "'")
//         .then(
//           (res) => {
//             setLoading(false);
//             let bal = res.data;
//             //console.log(bal);
//             if (bal && bal.length > 0) {
//               if (
//                 parseFloat(bal[0].BUYING_POWER) <
//                 parseFloat(bal[0].TOTAL_BALANCE)
//               ) {
//                 setIBalance(bal[0].BUYING_POWER);
//               } else if (
//                 parseFloat(bal[0].BUYING_POWER) >
//                 parseFloat(bal[0].TOTAL_BALANCE)
//               ) {
//                 setIBalance(bal[0].TOTAL_BALANCE);
//               } else {
//                 setIBalance(bal[0].BUYING_POWER);
//               }
//             }

//             // this.form.get('accountBalance').setValue(this.accountBalance);
//             //this.form.get('Amount').setValidators(Validators.max(this.accountBalance));
//           },
//           (error) => {
//             setLoading(false);
//           },
//         );
//     }
//   };

//   const verifyOTP = async (code) => {
//     if (code === '') {
//       customConfirmationWithTitle(t, '', t('otp_required'), true, () => {});
//       return;
//     }
//     let user = await getUserDetail();
//     commonDataService
//       .verifyOTP(user.user_id, sessionId.toString(), code, '', '4')
//       .then((res) => {
//         if (res.data.status) {
//           saveConfirmedChanges();
//         } else {
//           customConfirmationWithTitle(t, '', res.data.msg, true, () => {});
//         }
//       });
//   };

//   const saveConfirmedChanges = () => {
//     try {
//       setOpenModal(false);
//       setLoading(true);
//       commonDataService.getIPAddress().then(
//         (res) => {
//           let jsonData = [
//             `'${iAccountId}'`,
//             amount?.actualNumberValue,
//             `${comments}`,
//             `'${cashAccount}'`,
//             `'${res.data}'`,
//           ];

//           commonDataService
//             .postRequest(
//               'Client_Deposit_Withdrawl',
//               'add_withdraw_request',
//               JSON.stringify(jsonData),
//             )
//             .then((wRes: any) => {
//               console.log(wRes.data);
//               // debugger;
//               setLoading(false);
//               if (wRes && wRes.data && wRes.data.status) {
//                 customConfirmationWithTitle(t, '', wRes.data.msg, true, () => {
//                   navigation.goBack();
//                 });
//               } else {
//                 customConfirmationWithTitle(
//                   t,
//                   t('error'),
//                   wRes.data.msg,
//                   true,
//                   () => {},
//                 );
//               }
//             });
//         },
//         (error) => {
//           setLoading(false);
//         },
//       );
//     } catch (error) {
//       //this.loadingService.showLoading(false);
//       //this.logService.error(error);
//     }
//   };

//   const loadSystemConfig = () => {
//     commonDataService.systemConfig().then((res) => {
//       setSysConfig(res.data);
//     });
//   };

//   const reset = () => {
//     setAmount({
//       displayValue: null,
//       actualNumberValue: null,
//     });
//     setComments('');
//   };
//   const styles = StyleSheet.create({
//     borderStyleBase: {
//       width: 45,
//       height: 45,
//       color: colors.text,
//       borderColor: colors.text,
//     },

//     borderStyleHighLighted: {
//       borderColor: colors.text,
//       color: colors.text,
//     },

//     underlineStyleBase: {
//       width: 45,
//       height: 45,
//       borderWidth: 1,
//       borderColor: colors.text,
//       color: colors.text,
//     },

//     underlineStyleHighLighted: {
//       borderColor: colors.text,
//       color: colors.text,
//     },
//   });
//   useEffect(() => {
//     loadSystemConfig();
//     loadInvestmentAccounts();
//     //fetchBanks();
//   }, []);

//   const timeDisplay = (remainingTime) => {
//     const minutes = Math.floor(remainingTime / 60);
//     const seconds = remainingTime % 60;

//     return `${minutes.toString().padStart(2, '0')}:${seconds
//       .toString()
//       .padStart(2, '0')}`;
//   };

//   const reSendOTP = async () => {
//     let that = this;
//     let user = await getUserDetail();
//     //console.log(user);
//     commonDataService
//       .sendOTP(
//         user.cr01_id,
//         user.user_id,
//         user.UserName,
//         sessionId.toString(),
//         '5',
//       )
//       .then((res) => {
//         if (res.data.status) {
//           setCountdown(true);

//           setCounterKey((prevKey) => prevKey + 1);
//         } else {
//           alert(res.data.msg);
//         }
//       });
//   };

//   return (
//     <>
//       <DisableScreenshot />
//       {openOTPModal ? (
//         <ScrollView>
//           <View
//             style={{
//               backgroundColor: colors.gray,
//               paddingTop: sizes.xl,
//               justifyContent: 'center',
//             }}>
//             <View>
//               <Text h4 color={'grey'} align="center">
//                 {t('SMS_OTP_Verification')}
//               </Text>
//             </View>
//             <View style={{marginHorizontal: sizes.sm}}>
//               <Block marginTop={sizes.sm}>
//                 <View style={{margin: sizes.sm}}>
//                   <Text semibold>{t('SMS_OTP_DETAIL')}</Text>
//                 </View>
//                 <View>
//                   <View style={{alignItems: 'center'}}>
//                     {countdown ? (
//                       <CountdownCircleTimer
//                         onComplete={() => {
//                           setCountdown(false);
//                         }}
//                         key={counterKey}
//                         size={60}
//                         isPlaying
//                         duration={180}
//                         colors={['#004777', '#F7B801', '#A30000', '#A30000']}
//                         colorsTime={[7, 5, 2, 0]}>
//                         {({remainingTime}) => (
//                           <Text>{timeDisplay(remainingTime)}</Text>
//                         )}
//                       </CountdownCircleTimer>
//                     ) : (
//                       // <View>
//                       //   <Button
//                       //     onPress={() => {
//                       //       //BIOOTP ? handleSMSOTP() : handleResendOTP();
//                       //       //handleSMSOTP()
//                       //     }}>
//                       //     <Text color={colors.heading}>
//                       //       {t('Resend_SMS_OTP')}
//                       //     </Text>
//                       //   </Button>
//                       // </View>
//                       <></>
//                     )}
//                   </View>
//                   <View
//                     style={{alignItems: 'center', justifyContent: 'center'}}>
//                     <OTPInputView
//                       pinCount={4}
//                       style={{width: '80%', height: 100}}
//                       autoFocusOnLoad={false}
//                       codeInputFieldStyle={styles.underlineStyleBase}
//                       codeInputHighlightStyle={styles.underlineStyleHighLighted}
//                       onCodeChanged={(code) => setUserOTP(code)}
//                       onCodeFilled={(code) => {
//                         //handleOTP(code);
//                         //setLoading(true);
//                         //setOTP(code);
//                         //setTimeout(()=>{verifyOTP();},250)
//                         //console.log(`Code is ${code}, you are good to go!`);
//                         //verifyOTP(code);
//                       }}
//                     />

//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'center',
//                       }}>
//                       <Button
//                         radius={100}
//                         onPress={() => {
//                           setOpenModal(false);
//                           setOpenOTPModal(false);
//                           //setBIOOTP(false);
//                         }}
//                         width={'30%'}
//                         primary
//                         marginVertical={sizes.sm}
//                         marginHorizontal={sizes.sm}>
//                         <Text bold primary transform="uppercase" color={'#fff'}>
//                           {t('Back')}
//                         </Text>
//                       </Button>
//                       {!countdown ? (
//                         <Button
//                         radius={10}
//                           onPress={() => reSendOTP()}
//                           width={100}
//                           primary
//                           marginVertical={sizes.sm}>
//                           <Text
//                             bold
//                             primary
//                             transform="uppercase"
//                             color={'#fff'}>
//                             {t('Resend_SMS_OTP')}
//                           </Text>
//                         </Button>
//                       ) : (
//                         <></>
//                       )}
//                       <Button
//                         radius={100}
//                         onPress={() => verifyOTP(userOTP)}
//                         width={'30%'}
//                         primary
//                         marginVertical={sizes.sm}
//                         marginHorizontal={sizes.sm}>
//                         <Text bold primary transform="uppercase" color={'#fff'}>
//                           {t('Verify')}
//                         </Text>
//                       </Button>
//                     </View>
//                     {/* <View>
//                     <Button onPress={handleResendOTP}>
//                       <Text color={colors.heading}>
//                         {t('Resend_SMS_OTP')}
//                       </Text>
//                     </Button>
//                   </View> */}
//                   </View>
//                 </View>
//               </Block>
//             </View>
//           </View>
//         </ScrollView>
//       ) : (
//         <ScrollView
//           style={{flex: 1, flexGrow: 1}}
//           keyboardShouldPersistTaps="handled">
//           <>
//             {/* <Modal
//             size={'xl'}
//             isOpen={openOTPModal}
//           >
//             <Modal.Content>

//               <Modal.Body>
//                 <OTP sessionId={sessionId} verifyFnCallBack={verifyOTPCallBack} cancelFnCallback={cancelOTPCallBack}></OTP>
//               </Modal.Body>

//             </Modal.Content>
//           </Modal> */}

//             <Modal size={'xl'} isOpen={openModal}>
//               <Modal.Content>
//                 <Modal.Body>
//                   <Text h4 center>
//                     {t('are_you_sure')}
//                   </Text>

//                   <Text center marginTop={5} p size={sizes.sm}>
//                     {warningMsg}
//                   </Text>
//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'center',

//                       marginTop: 25,
//                     }}>
//                     <Button
//                       onPress={() => {
//                         if (
//                           sysConfig &&
//                           sysConfig?.otp_enabled === 1 &&
//                           sysConfig?.sms_enabled === 1
//                         ) {
//                           sendOTP();
//                         } else {
//                           saveConfirmedChanges();
//                         }
//                       }}
//                       width={100}
//                       radius={10}
//                       style={{marginRight: 2, marginLeft: 5}}
//                       color={'#DD6B55'}>
//                       <Text bold primary color={'#fff'}>
//                         {t('confirm')}
//                       </Text>
//                     </Button>
//                     <Button
//                       onPress={() => {
//                         setOpenModal(false);
//                         setWarningMessage('');
//                       }}
//                       width={100}
//                       radius={10}
//                       style={{marginRight: 2, marginLeft: 5}}
//                       color={'#ddd'}>
//                       <Text bold primary color={'#444'}>
//                         {t('cancel')}
//                       </Text>
//                     </Button>
//                   </View>
//                 </Modal.Body>
//               </Modal.Content>
//             </Modal>

//             <View style={{}}>
//               <Block color={colors.background} align={'center'}>
//                 <Block
//                   style={{
//                     flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                     backgroundColor: '#d6dfe6',
//                     width: '100%',
//                   }}
//                   paddingVertical={7}
//                   marginTop={10}
//                   paddingHorizontal={sizes.sm}>
//                   <Text h5 bold color={colors.heading}>
//                     {t('withdraw')}
//                   </Text>
//                 </Block>
//               </Block>
//               <Block margin={sizes.sm}>
//                 <View>
//                   <View style={{marginTop: sizes.sm}}>
//                     <Block card radius={4}>
//                       <Center>
//                         <Box>
//                           {/* <Text bold>{t('inv_account')}</Text> */}
//                           <Text bold>
//                             {t('inv_account')} <Text danger>*</Text>
//                           </Text>
//                           <Select
//                             // selectedValue={iAccountId}
//                             placeholder={t('select_account')}
//                             color={colors.text}
//                             minWidth="full"
//                             accessibilityLabel="Choose Service"
//                             _selectedItem={{
//                               bg: '#d6dfe6',
//                               endIcon: <CheckIcon size="5" />,
//                             }}
//                             mt={1}
//                             onValueChange={(value) =>
//                               loadInvestmentAccountBalance(value)
//                             }>
//                             {data &&
//                               data.map((index) => {
//                                 return (
//                                   <Select.Item
//                                     label={
//                                       locale === 'ar'
//                                         ? index.LABEL
//                                         : index.LABEL
//                                     }
//                                     value={index.ID}
//                                     key={index.ID}
//                                   />
//                                 );
//                               })}
//                           </Select>
//                         </Box>
//                       </Center>
//                       <Text bold>
//                         {t('balance')} <Text danger>*</Text>
//                       </Text>
//                       <Input
//                         textAlign={locale === 'ar' ? 'right' : 'left'}
//                         isDisabled={true}
//                         danger={Boolean(iBalance === 0)}
//                         autoCapitalize="none"
//                         marginBottom={5}
//                         //label={t('balance')}
//                         placeholder=""
//                         disabled
//                         defaultValue={numberWithCommas(iBalance, 2)}
//                       />
//                       <Center>
//                         <Box>
//                           <Text bold>
//                             {t('acc_no')} <Text danger>*</Text>
//                           </Text>
//                           <Select
//                             // selectedValue={value}
//                             placeholder={t('select_account')}
//                             color={colors.text}
//                             minWidth="full"
//                             accessibilityLabel="Choose Service"
//                             _selectedItem={{
//                               bg: '#d6dfe6',
//                               endIcon: <CheckIcon size="5" />,
//                             }}
//                             mt={1}
//                             onValueChange={(value) => setCashAccount(value)}>
//                             {cashAccList &&
//                               cashAccList.map((index) => {
//                                 return (
//                                   <Select.Item
//                                     label={
//                                       locale === 'ar'
//                                         ? index.LABEL
//                                         : index.LABEL
//                                     }
//                                     value={index.ID}
//                                     key={index.ID}
//                                   />
//                                 );
//                               })}
//                           </Select>
//                         </Box>
//                       </Center>
//                       <Text bold>
//                         {t('amount')} <Text danger>*</Text>
//                       </Text>
//                       <Input
//                         returnKeyType="done"
//                         textAlign={locale === 'ar' ? 'right' : 'left'}
//                         placeholderTextColor={colors.black}
//                         autoCapitalize="none"
//                         marginBottom={5}
//                         // label={t('amount')}
//                         value={amount.displayValue}
//                         placeholder="0.00"
//                         keyboardType="numeric"
//                         onBlur={() => handleBlur(amount?.displayValue)}
//                         onChangeText={(value) => commaFormat(value)}
//                       />
//                       <Text bold>
//                         {t('comments')} <Text danger>*</Text>
//                       </Text>
//                       <Input
//                         autoCapitalize="none"
//                         marginBottom={sizes.sm}
//                         // label={t('comments')}
//                         value={comments}
//                         placeholder=""
//                         multiline
//                         numberOfLines={5}
//                         onChangeText={(value) => setComments(value)}
//                       />

//                       <View
//                         style={{
//                           flexDirection: 'row',
//                           justifyContent: 'flex-end',
//                           marginVertical: sizes.sm,
//                         }}>
//                         <Button
//                           onPress={async () => {
//                             await withdrawCash();
//                           }}
//                           disabled={
//                             !iAccountId ||
//                             !iBalance ||
//                             !cashAccount ||
//                             amount?.actualNumberValue === '' ||
//                             amount?.actualNumberValue === '0' ||
//                             amount?.actualNumberValue <= 0 ||
//                             comments === '' ||
//                             loading
//                           }
//                           width={'40%'}
//                           danger
//                           radius={10}
//                           marginHorizontal={5}>
//                           <Text bold primary color={'#fff'}>
//                             {t('withdraw_')}
//                           </Text>
//                         </Button>

//                         <Button
//                           onPress={() => {
//                             reset();
//                           }}
//                           width={100}
//                           style={{backgroundColor: '#444'}}
//                           color={'#d6dfe6'}
//                           radius={10}>
//                           <Text bold primary color={'#444'}>
//                             {t('reset')}
//                           </Text>
//                         </Button>
//                       </View>
//                     </Block>
//                     <Text danger>*({t('required')})</Text>
//                   </View>
//                 </View>
//               </Block>
//             </View>
//           </>
//         </ScrollView>
//       )}
//       {loading ? <Loading></Loading> : <></>}
//     </>
//   );
// };

// export default Withdraw;

import {View, Text} from 'react-native';
import React from 'react';

export default function Withdraw() {
  return (
    <View>
      <Text>Withdraw</Text>
    </View>
  );
}
