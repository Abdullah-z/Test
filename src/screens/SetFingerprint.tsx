// import {View} from 'react-native';
// import React, {useState} from 'react';
// import {ScrollView} from 'react-native-gesture-handler';
// import {Block, Button, Text} from '../components';
// import {useTheme, useTranslation} from '../hooks';
// import {Checkbox, FormControl, Input, Radio} from 'native-base';
// import uuid from 'react-native-uuid';
// import jsSHA from 'jssha';
// import MekyalLogo from '../components/MekyalLogo';
// import CommonDataService, {
//   decryptData,
//   getUserDetail,
//   REACT_APP_API_URL,
//   USERDATA_KEY,
// } from '../services/common-data-service';

// export default function SetFingerprint() {
//   const {colors, fonts, sizes} = useTheme();
//   const {locale, setLocale} = useTranslation();
//   const [sessionId, setSessionId] = useState(uuid.v4());
//   const commonDataService = new CommonDataService();
//   const [loading, setLoading] = useState(false);

//   const handleLanguageButton = (lang) => {
//     setLocale(lang);

//     const handleSignin = () => {
//       setLoading(true);
//       const shaObj = new jsSHA('SHA-512', 'TEXT', {encoding: 'UTF8'});
//       shaObj.update(password);

//       commonDataService.login(ID, password, sessionId).then(
//         async (res) => {
//           setLoading(false);
//           let user = res.data;

//           if (
//             user &&
//             user.status &&
//             user.systemConfig &&
//             user.systemConfig.otp_enabled === 1
//           ) {
//             let otp_response = user.OTPRespose;
//             setUserModel(user);
//             if (otp_response.status) {
//               setCounterKey((pKey) => pKey + 1);
//               setStatus('1');
//             } else {
//               alert(t('otp_locked'));
//             }
//           } else if (
//             user &&
//             user.status &&
//             user.systemConfig &&
//             user.systemConfig.otp_enabled === 0
//           ) {
//             setStatus(0),
//               setFirstName(user.name),
//               setToken(user.sso_token),
//               setRole(user.role),
//               // setId(newdata.IdentityNumber),
//               setDBID(user.user_id),
//               await AsyncStorage.setItem(USERDATA_KEY, JSON.stringify(user));
//             navigation.navigate('Home', {Id: user.user_id});
//           } else {
//             alert(user.msg);
//             //setStatus('1');
//           }
//         },
//         (error) => {
//           setLoading(false);
//         },
//       );

//       // commonDataService
//       //   .executeApiCall(SERVICE_ROUTE.VALIDATE_SEND_OTP, {
//       //     email: ID,
//       //     password: password,
//       //     SessionId: sessionId,
//       //   })
//       //   .then((res) => {
//       //     // console.log(res);
//       //     setLoading(false);
//       //     res.data.Status === 1
//       //       ? (setStatus('1'), setUserAccountStatus(res.data.user_account_status))
//       //       : Alert.alert(t('Error'), res.data.Message, [
//       //           {
//       //             text: 'Close',
//       //             style: 'cancel',
//       //           },
//       //         ]);
//       //   });
//     };
//   };
//   return (
//     <ScrollView>
//       <Block marginTop={sizes.md} marginHorizontal={sizes.sm}>
//         <MekyalLogo />

//         <Block
//           marginLeft={sizes.sm}
//           marginRight={sizes.sm}
//           style={{
//             flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//           }}>
//           <Radio.Group
//             onChange={(value) => {
//               handleLanguageButton(value);
//             }}
//             value={locale}
//             flexDirection="row"
//             name="myRadioGroup"
//             accessibilityLabel="favorite number">
//             <View
//               style={{
//                 flexDirection: locale === 'en' ? 'row' : 'row-reverse',
//                 width: '100%',
//               }}>
//               <Radio accessibilityLabel="radio" size="sm" my={1} value={'en'}>
//                 <Text>English</Text>
//               </Radio>

//               <Radio
//                 accessibilityLabel="radio"
//                 size="sm"
//                 my={1}
//                 ml={2}
//                 style={{
//                   marginLeft: 15,
//                   marginTop: 2,
//                   marginRight: 15,
//                 }}
//                 value={'ar'}>
//                 <Text>عربي</Text>
//               </Radio>
//             </View>
//           </Radio.Group>
//         </Block>
//         <Block>
//           <FormControl.Label>Email</FormControl.Label>

//           <Input></Input>
//           <FormControl.Label>Password</FormControl.Label>
//           <Input></Input>
//           <Checkbox value={'1'} marginTop={sizes.xs}>
//             Agree
//           </Checkbox>
//           <Button primary marginTop={sizes.sm}>
//             <Text white>Continue</Text>
//           </Button>
//         </Block>
//       </Block>
//     </ScrollView>
//   );
// }

import {View, Text} from 'react-native';
import React from 'react';

export default function SetFingerprint() {
  return (
    <View>
      <Text>SetFingerprint</Text>
    </View>
  );
}
