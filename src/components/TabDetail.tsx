// import React from 'react';
// import Block from './Block';
// import Text from './Text';
// import {t} from 'i18n-js';
// import {ScrollView, View} from 'react-native';
// import StatsCard from './StatsCard';
// import VideoPlayer from '../screens/VideoPlayer';
// import {
//   Badge,
//   Box,
//   Center,
//   NativeBaseProvider,
//   Progress,
//   Row,
// } from 'native-base';
// import {sub} from 'react-native-reanimated';
// import {useTheme, useTranslation} from '../hooks/';
// import NumberWithCommas from './NumberWithCommas';

// const TabDetail = (props) => {
//   const {colors, sizes} = useTheme();
//   const {locale} = useTranslation();

//   return (
//     <ScrollView>
//       <View
//         style={{
//           marginHorizontal: sizes.sm,
//           marginVertical: sizes.sm,
//           backgroundColor: colors.background,
//         }}>
//         <Block card marginTop={sizes.sm}>
//           <Text
//             h3
//             color={colors.heading}
//             style={{
//               textAlign:
//                 Platform.OS === 'ios' && locale === 'ar' ? 'right' : 'left',
//             }}>
//             {locale === 'en-US' || locale === 'en'
//               ? props.name
//               : props.nameArabic}
//           </Text>

//           <Text
//             style={{
//               textAlign:
//                 Platform.OS === 'ios' && locale === 'ar' ? 'right' : 'left',
//             }}>
//             {locale === 'en-US' || locale === 'en'
//               ? props.description
//               : props.descriptionArabic}
//           </Text>
//         </Block>

//         <Block card marginVertical={sizes.sm}>
//           <Block
//             row
//             paddingVertical={sizes.sm}
//             marginVertical={sizes.sm}
//             style={{
//               borderBottomWidth: 1,

//               borderColor: '#D3D3D3',
//             }}>
//             <Block align="center">
//               <Text h5>
//                 {NumberWithCommas(parseFloat(props.valuation).toFixed(0))}
//               </Text>
//               <Text>{t('CompanyValuation')}</Text>
//             </Block>
//             <Block align="center">
//               <Text h5>
//                 {NumberWithCommas(parseFloat(props.targetAmount).toFixed(0))}
//               </Text>
//               <Text>{t('MaximumTarget')}</Text>
//             </Block>
//             <Block align="center">
//               <Text h5>
//                 {NumberWithCommas(parseFloat(props.sharePrice).toFixed(0))}
//               </Text>
//               <Text>{t('SharePrice')}</Text>
//             </Block>
//           </Block>

//           <Block style={{borderBottomWidth: 1, borderColor: '#D3D3D3'}}>
//             <Text h5 color={colors.heading} center>
//               {t('Subscription')}
//             </Text>

//             <Block row marginVertical={sizes.sm}>
//               <Block align="center">
//                 <Text h5>
//                   {NumberWithCommas(
//                     props.subavg ? parseFloat(props.subavg).toFixed(2) : 0,
//                   )}
//                 </Text>
//                 <Text>{t('Average')}</Text>
//               </Block>
//               <Block align="center">
//                 <Text h5>
//                   {NumberWithCommas(parseFloat(props.submax).toFixed(0))}
//                 </Text>
//                 <Text>{t('Highest')}</Text>
//               </Block>
//               <Block align="center">
//                 <Text h5>
//                   {NumberWithCommas(parseFloat(props.submin).toFixed(0))}
//                 </Text>
//                 <Text>{t('Lowest')}</Text>
//               </Block>
//             </Block>
//           </Block>

//           <Block
//             marginTop={sizes.sm}
//             style={{borderBottomWidth: 1, borderColor: '#D3D3D3'}}>
//             <Text h5 color={colors.heading} center>
//               {t('SharesAllowed')}
//             </Text>

//             <Block row marginVertical={sizes.sm}>
//               <Block align="center">
//                 <Text h5>{props.sharesmin}</Text>
//                 <Text>{t('Minimum')}</Text>
//               </Block>
//               <Block align="center">
//                 <Text h5>{props.sharesmax}</Text>
//                 <Text>{t('Maximum')}</Text>
//               </Block>
//             </Block>
//           </Block>

//           <Block style={{borderBottomWidth: 1, borderColor: '#D3D3D3'}}>
//             <Block row marginVertical={sizes.sm}>
//               <Block align="center">
//                 <Text h5>{props.investors}</Text>
//                 <Text>{t('CurrentInvestors')}</Text>
//               </Block>
//             </Block>
//           </Block>

//           <Block row marginVertical={sizes.sm}>
//             <Block align="center">
//               <Text h5>{props.startDate}</Text>
//               <Text>{t('From')}</Text>
//             </Block>
//             <Block align="center">
//               <Text h5>{props.endDate}</Text>
//               <Text>{t('To')}</Text>
//             </Block>
//           </Block>
//         </Block>

//         <Block card>
//           <Block row marginVertical={sizes.sm}>
//             <Block align="center">
//               <Block>
//                 <Block row marginVertical={sizes.sm}>
//                   <View
//                     style={{
//                       width: '70%',
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                     }}>
//                     <Text>{t('RaisedAmount')}:</Text>
//                     <Text bold>
//                       {NumberWithCommas(
//                         parseFloat(props.raisedAmount).toFixed(0),
//                       )}{' '}
//                       {t('SAR')}
//                     </Text>
//                   </View>
//                   <View style={{width: '30%', alignItems: 'flex-end'}}>
//                     <Text bold color={colors.text}>
//                       {((props.raisedAmount / props.targetAmount) * 100)
//                         .toString()
//                         .substring(0, 4)}
//                       %
//                     </Text>
//                   </View>
//                 </Block>
//                 <NativeBaseProvider>
//                   <Center w="100%">
//                     <Box w="100%" maxW="400">
//                       <Progress
//                         value={(props.raisedAmount / props.targetAmount) * 100}
//                         mx="4"
//                         bg="coolGray.100"
//                         _filledTrack={{
//                           bg: colors.heading,
//                         }}
//                       />
//                     </Box>
//                   </Center>
//                 </NativeBaseProvider>
//                 <Block row marginVertical={sizes.sm}>
//                   <View
//                     style={{
//                       width: '70%',
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                     }}>
//                     <Text>{t('TargetAmount')}:</Text>
//                     <Text bold>
//                       {NumberWithCommas(
//                         parseFloat(props.targetAmount).toFixed(0),
//                       )}{' '}
//                       {t('SAR')}
//                     </Text>
//                   </View>
//                   <View style={{width: '30%', alignItems: 'flex-end'}}>
//                     <NativeBaseProvider>
//                       {props.allowed == 1 ? (
//                         props.remainingDays > 0 ? (
//                           <Badge colorScheme="error" alignSelf="center">
//                             <Text semibold color={'#8b0000'} size={12}>
//                               {props.remainingDays} {t('DaysLeft')}
//                             </Text>
//                           </Badge>
//                         ) : props.remainingDays === 0 &&
//                           props.remainingHours > 0 ? (
//                           <Badge colorScheme="error" alignSelf="center">
//                             <Text semibold color={'#8b0000'} size={12}>
//                               {props.remainingHours} {t('HoursLeft')}
//                             </Text>
//                           </Badge>
//                         ) : props.remainingDays === 0 &&
//                           props.remainingHours === 0 ? (
//                           <Badge colorScheme="error" alignSelf="center">
//                             <Text semibold color={'#8b0000'} size={12}>
//                               {props.remainingMinutes} {t('MinutesLeft')}
//                             </Text>
//                           </Badge>
//                         ) : (
//                           <></>
//                         )
//                       ) : (
//                         <Badge colorScheme="success" alignSelf="center">
//                           <Text semibold color={'#023020'} size={12}>
//                             {t('CompletedChip')}
//                           </Text>
//                         </Badge>
//                       )}
//                     </NativeBaseProvider>
//                   </View>
//                 </Block>
//               </Block>
//             </Block>
//           </Block>
//         </Block>
//       </View>
//     </ScrollView>
//   );
// };

// export default TabDetail;

import {View, Text} from 'react-native';
import React from 'react';

export default function TabDetail() {
  return (
    <View>
      <Text>TabDetail</Text>
    </View>
  );
}
