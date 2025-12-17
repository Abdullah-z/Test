// import {
//   Alert,
//   EdgeInsetsPropType,
//   ScrollView,
//   View,
//   ViewBase,
// } from 'react-native';
// import React, {useState} from 'react';
// import Block from './Block';
// import Text from './Text';
// import {useData, useTheme, useTranslation} from '../hooks';
// import Button from './Button';
// import {
//   Actionsheet,
//   Box,
//   Center,
//   Icon,
//   InputRightAddon,
//   useDisclose,
// } from 'native-base';
// import Image from './Image';
// import {Ionicons} from '@expo/vector-icons';
// import CommonDataService from '../services/common-data-service';
// import {SERVICE_ROUTE} from '../services/endpoints';
// import Loading from './Loading';
// import {useNavigation} from '@react-navigation/core';

// const PaymentControl = (props) => {
//   const {t} = useTranslation();
//   const commonDataService = new CommonDataService();
//   const navigation = useNavigation();
//   const [step, setstep] = useState(1);
//   const {colors, fonts, sizes} = useTheme();
//   const {isOpen, onOpen, onClose} = useDisclose();
//   const {balance} = useData();
//   const [loading, setloading] = useState(false);
//   const [url, seturl] = useState('');
//   const {locale} = useTranslation();

//   const handleWalletPayment = () => {
//     setloading(true);
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.PAYMENT, {
//         ProjectId: props.projectId,
//         CampaignId: props.campaignId,
//         Amount: props.amount,
//         Shares: props.shares,
//         SharePrice: props.sharePrice,
//         TransType: 1,
//       })
//       .then((res) => {

//         setloading(false);
//         Alert.alert(
//           res.data.Status === 1 ? t('Success') : t('Error'),
//           res.data.Message,
//           [
//             {
//               text: t('Close'),
//               style: 'default',
//             },
//           ],
//         );
//       });
//   };

//   const handleCardPayment = () => {
//     setloading(true);
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.PAYMENT, {
//         ProjectId: props.projectId,
//         CampaignId: props.campaignId,
//         Amount: props.amount,
//         Shares: props.shares,
//         SharePrice: props.sharePrice,
//         TransType: 2,
//       })
//       .then((res) => {
//         setloading(false);

//         res.data.Status === 1
//           ? (seturl(res.data.Message),
//             onClose(false),
//             navigation.navigate('PaymentScreen', {url: res.data.Message}))
//           : Alert.alert(t('Error'), res.data.Message, [
//               {
//                 text: t('Close'),
//                 style: 'default',
//               },
//             ]);
//       });
//   };

//   const handleWalletConfirmation = () => {
//     Alert.alert(
//       t('Confirmation'),
//       locale === 'ar'
//         ? ' هل ترغب في الاستثمار بمبلغ' + props.amount + 'ريال في هذه الفرصة '
//         : 'Are you sure to invest ' + props.amount + 'SAR in this project',
//       [
//         {
//           text: t('Yes'),
//           style: 'default',
//           onPress: () => handleWalletPayment(),
//         },
//         {
//           text: t('Cancel'),
//           style: 'default',
//         },
//       ],
//     );
//   };

//   const handleCardConfirmation = () => {
//     Alert.alert(
//       t('Confirmation'),
//       locale === 'ar'
//         ? ' هل ترغب في الاستثمار بمبلغ' + props.amount + 'ريال في هذه الفرصة '
//         : 'Are you sure to invest ' + props.amount + 'SAR in this project',
//       [
//         {
//           text: t('Yes'),
//           style: 'default',
//           onPress: () => handleCardPayment(),
//         },
//         {
//           text: t('Cancel'),
//           style: 'default',
//         },
//       ],
//     );
//   };

//   return (
//     <>
//       <ScrollView>
//         <>
//           <Actionsheet isOpen={isOpen} onClose={onClose}>
//             <Actionsheet.Content backgroundColor={colors.card}>
//               {loading ? (
//                 <Loading />
//               ) : (
//                 <>
//                   <Actionsheet.Item
//                     onPress={() => {
//                       handleWalletConfirmation();
//                     }}
//                     backgroundColor={colors.card}
//                     startIcon={
//                       <Icon
//                         as={<Ionicons name={'wallet'} />}
//                         color={colors.text}
//                         size="xl"
//                       />
//                     }>
//                     <Text p bold color={colors.text}>
//                       {t('MekyalAccount')}
//                     </Text>
//                     <Text p color={colors.text}>
//                       {balance} {t('SAR')}
//                     </Text>
//                   </Actionsheet.Item>
//                   <Actionsheet.Item
//                     onPress={() => {
//                       handleCardConfirmation();
//                     }}
//                     backgroundColor={colors.card}
//                     startIcon={
//                       <Icon
//                         as={<Ionicons name={'card'} />}
//                         color={colors.text}
//                         size="xl"
//                       />
//                     }>
//                     <Text p bold color={colors.text}>
//                       {t('OnlinePayment')}
//                     </Text>
//                     <View style={{flexDirection: 'row', marginTop: 3}}>
//                       <Image
//                         resizeMode="contain"
//                         source={require('../assets/icons/visa.png')}
//                         width={30}
//                         height={15}
//                         marginHorizontal={3}
//                       />
//                       <Image
//                         resizeMode="contain"
//                         source={require('../assets/icons/masterCard.png')}
//                         width={30}
//                         height={15}
//                         marginHorizontal={3}
//                       />
//                       <Image
//                         resizeMode="contain"
//                         source={require('../assets/icons/mada.png')}
//                         width={30}
//                         height={15}
//                         marginHorizontal={3}
//                       />
//                     </View>
//                   </Actionsheet.Item>
//                 </>
//               )}
//             </Actionsheet.Content>
//           </Actionsheet>
//         </>
//         <Block card width={'100%'}>
//           {/* {step === 1 ? (
//             <Text size={12}>{t('Client_Ack_1')}</Text>
//           ) : step === 2 ? (
//             <Text size={12}>{t('Client_Ack_2')}</Text>
//           ) : step === 3 ? (
//             <Text size={12}>{t('Client_Ack_3')}</Text>
//           ) : step === 4 ? (
//             <Text size={12}>{t('Client_Ack_4')}</Text>
//           ) : step === 5 ? (
//             <Text size={12}>{t('Client_Ack_5')}</Text>
//           ) : step === 6 ? (
//             <Text size={12}>{t('Client_Ack_6')}</Text>
//           ) : step === 7 ? (
//             <Text size={12}>{t('Client_Ack_7')}</Text>
//           ) : (
//             <></>
//           )} */}

//           <Text size={12}>1. {t('Client_Ack_1')}</Text>
//           <Text size={12}>2. {t('Client_Ack_2')}</Text>
//           <Text size={12}>3. {t('Client_Ack_3')}</Text>
//           <Text size={12}>4. {t('Client_Ack_4')}</Text>
//           <Text size={12}>5. {t('Client_Ack_5')}</Text>
//           <Text size={12}>6. {t('Client_Ack_6')}</Text>
//           <Text size={12}>7. {t('Client_Ack_7')}</Text>
//         </Block>

//         <View
//           style={{
//             flexDirection: 'row',
//             marginVertical: sizes.sm,
//             justifyContent: 'center',
//           }}>
//           {step >= 2 ? (
//             <Button
//               radius={100}
//               marginHorizontal={sizes.sm}
//               width={'30%'}
//               secondary
//               color={'#555555'}
//               onPress={() => setstep(step - 1)}>
//               <Text bold color={'#fff'}>
//                 {t('Back')}
//               </Text>
//             </Button>
//           ) : (
//             <></>
//           )}

//           {step <= 1 ? (
//             <Button
//               radius={100}
//               marginHorizontal={sizes.sm}
//               width={'30%'}
//               secondary
//               color={'#82D4DA'}
//               onPress={() => setstep(step + 1)}>
//               <Text bold>{t('Agree')}</Text>
//             </Button>
//           ) : (
//             <Button
//               width={'30%'}
//               radius={100}
//               secondary
//               color={'#82D4DA'}
//               onPress={() => {
//                 props.valid
//                   ? onOpen()
//                   : Alert.alert(
//                       t('Error'),
//                       t('NoOfSharesError') +
//                         props.sharesmin +
//                         t('and') +
//                         props.sharesmax,
//                       [
//                         {
//                           text: 'Close',
//                           style: 'default',
//                         },
//                       ],
//                     );
//               }}>
//               <Text bold>{t('InvestNow')}</Text>
//             </Button>
//           )}
//         </View>
//       </ScrollView>
//     </>
//   );
// };

// export default PaymentControl;

import {View, Text} from 'react-native';
import React from 'react';

export default function PaymentControl() {
  return (
    <View>
      <Text>PaymentControl</Text>
    </View>
  );
}
