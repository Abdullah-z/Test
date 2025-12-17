// import {View, ScrollView} from 'react-native';
// import React from 'react';
// import Block from './Block';
// import Image from './Image';
// import Text from './Text';
// import {Badge, Box, Center, NativeBaseProvider, Progress} from 'native-base';
// import Button from './Button';
// import {useTheme, useTranslation} from '../hooks/';
// import {REACT_APP_API_URL} from '../services/common-data-service';
// import DetailsPage from '../screens/DetailsPage';
// import {useNavigation} from '@react-navigation/core';
// import NumberWithCommas from './NumberWithCommas';

// const OpportunityCard = (props) => {
//   const {locale} = useTranslation();
//   const navigation = useNavigation();
//   const {t} = useTranslation();
//   const {colors, sizes} = useTheme();

//   return (
//     <Block card marginBottom={sizes.sm}>
//       <Block>
//         <Image
//           height={200}
//           background
//           resizeMode="cover"
//           source={{
//             uri: REACT_APP_API_URL + 'get_document/' + props.header,
//           }}
//           radius={sizes.cardRadius}>
//           <Block color="rgba(0,0,0,0.3)" padding={sizes.padding}>
//             <Text
//               p
//               white
//               style={{
//                 textAlign:
//                   Platform.OS === 'ios' && locale === 'ar' ? 'right' : 'left',
//               }}>
//               {locale === 'ar'
//                 ? props.descriptionArabic.substring(0, 180)
//                 : props.description.substring(0, 180)}
//             </Text>

//             <Block row marginTop={sizes.sm}></Block>
//           </Block>
//         </Image>
//       </Block>

//       <View
//         style={{
//           flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//           alignItems: 'center',
//           justifyContent: 'flex-start',
//         }}>
//         <Image
//           margin={sizes.sm}
//           source={{
//             uri: REACT_APP_API_URL + 'get_document/' + props.logo,
//           }}
//           style={{
//             width: 50,
//             height: 50,
//           }}
//         />

//         <Text h4 semibold marginTop={sizes.sm}>
//           {locale === 'ar' ? props.nameArabic : props.name}
//         </Text>
//       </View>
//       {/* <View>
//         <Text center>
//           {locale === 'en-US' || locale === 'en'
//             ? props.category
//             : props.categoryArabic}
//         </Text>
//       </View> */}

//       <Block
//         row
//         paddingVertical={sizes.sm}
//         marginBottom={sizes.sm}
//         style={{
//           borderBottomWidth: 1,

//           borderColor: '#D3D3D3',
//         }}>
//         <Block align="center">
//           <Text bold>{props.sharePrice}</Text>
//           <Text>{t('SharePrice')}</Text>
//         </Block>
//         <Block align="center">
//           <Text bold>{NumberWithCommas(props.valuation)}</Text>
//           <Text>{t('CompanyValuation')}</Text>
//         </Block>

//         <Block align="center">
//           <Text bold>{props.investors}</Text>
//           <Text>{t('Investors')}</Text>
//         </Block>
//       </Block>

//       <Block>
//         <Block row marginVertical={sizes.sm}>
//           <View
//             style={{
//               width: '70%',
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//             }}>
//             <Text>{t('RaisedAmount')}: </Text>
//             <Text bold>
//               {NumberWithCommas(parseFloat(props.raisedAmount).toFixed(0))}
//               {t('SAR')}
//             </Text>
//           </View>
//           <View style={{width: '30%', alignItems: 'flex-end'}}>
//             <Text bold color={colors.text}>
//               {((props.raisedAmount / props.targetAmount) * 100)
//                 .toString()
//                 .substring(0, 4)}
//               %
//             </Text>
//           </View>
//         </Block>
//         <NativeBaseProvider>
//           <Center w="100%">
//             <Box w="100%" maxW="400">
//               <Progress
//                 value={(props.raisedAmount / props.targetAmount) * 100}
//                 mx="4"
//                 bg="coolGray.100"
//                 _filledTrack={{
//                   bg: colors.primary,
//                 }}
//               />
//             </Box>
//           </Center>
//         </NativeBaseProvider>
//         <Block row marginVertical={sizes.sm}>
//           <View
//             style={{
//               width: '70%',
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//             }}>
//             <Text> {t('TargetAmount')}: </Text>
//             <Text bold>
//               {NumberWithCommas(parseFloat(props.targetAmount).toFixed(0))}
//               {t('SAR')}
//             </Text>
//           </View>
//           <View style={{width: '30%', alignItems: 'flex-end'}}>
//             <NativeBaseProvider>
//               {/* {props.remainingDays >= 1 ? (
//                 <Badge colorScheme="error" alignSelf="center">
//                   <Text semibold color={'#8b0000'} size={12}>
//                     {props.remainingDays} {t('DaysLeft')}
//                   </Text>
//                 </Badge>
//               ) : (
//                 <Badge colorScheme="success" alignSelf="center">
//                   <Text semibold color={'#023020'} size={12}>
//                     {t('CompletedChip')}
//                   </Text>
//                 </Badge>
//               )} */}

//               {props.allowed == 1 ? (
//                 props.remainingDays > 0 ? (
//                   <Badge colorScheme="error" alignSelf="center">
//                     <Text semibold color={'#8b0000'} size={11}>
//                       {props.remainingDays} {t('DaysLeft')}
//                     </Text>
//                   </Badge>
//                 ) : props.remainingDays === 0 && props.remainingHours > 0 ? (
//                   <Badge colorScheme="error" alignSelf="center">
//                     <Text semibold color={'#8b0000'} size={11}>
//                       {props.remainingHours} {t('HoursLeft')}
//                     </Text>
//                   </Badge>
//                 ) : props.remainingDays === 0 && props.remainingHours === 0 ? (
//                   <Badge colorScheme="error" alignSelf="center">
//                     <Text semibold color={'#8b0000'} size={11}>
//                       {props.remainingMinutes} {t('MinutesLeft')}
//                     </Text>
//                   </Badge>
//                 ) : (
//                   <></>
//                 )
//               ) : (
//                 <Badge colorScheme="success" alignSelf="center">
//                   <Text semibold color={'#023020'} size={11}>
//                     {t('CompletedChip')}
//                   </Text>
//                 </Badge>
//               )}
//             </NativeBaseProvider>
//           </View>
//         </Block>
//       </Block>
//       <Block align="center" marginTop={sizes.sm}>
//         <Button
//           width={'95%'}
//           radius={100}
//           primary
//           marginHorizontal={sizes.sm}
//           onPress={() =>
//             navigation.navigate('Details', {
//               id: props.id,
//               campaignId: props.campaignId,
//               allowed: props.allowed,
//             })
//           }>
//           <Text bold primary color={'#fff'}>
//             {t('MoreDetails')}
//           </Text>
//         </Button>
//       </Block>
//     </Block>
//   );
// };

// export default OpportunityCard;

import {View, Text} from 'react-native';
import React from 'react';

export default function OpportunityCard() {
  return (
    <View>
      <Text>OpportunityCard</Text>
    </View>
  );
}
