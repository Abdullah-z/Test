// import React from 'react';
// import Block from './Block';
// import {useTheme, useTranslation} from '../hooks';
// import Text from './Text';
// import {View, Linking, ScrollView} from 'react-native';
// import {
//   Box,
//   Center,
//   HStack,
//   Icon,
//   NativeBaseProvider,
//   Pressable,
// } from 'native-base';
// import {Ionicons} from '@expo/vector-icons';
// import {useNavigation} from '@react-navigation/core';

// const TabDocuments = (props) => {
//   const navigation = useNavigation();
//   const {t} = useTranslation();
//   const {assets, colors, fonts, gradients, sizes} = useTheme();
//   const {locale} = useTranslation();
//   return (
//     <Block
//       card
//       marginHorizontal={sizes.sm}
//       width={'95%'}
//       marginVertical={sizes.sm}>
//       <NativeBaseProvider>
//         {(props.aboutCompanyURL &&
//           props.financialRatioURL &&
//           props.riskURL &&
//           props.riskURL &&
//           props.prospectusURL) === null ? (
//           <Text h5 semibold>
//             No Documents Available
//           </Text>
//         ) : props.aboutCompanyURL === null ? (
//           <></>
//         ) : (
//           <View
//             style={{
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//               alignItems: 'baseline',
//             }}>
//             <Icon
//               mx={2}
//               mb="1"
//               as={<Ionicons name={'document'} />}
//               color={colors.text}
//               size="lg"></Icon>
//             <Text
//               semibold
//               h5
//               marginTop={sizes.sm}
//               onPress={() =>
//                 navigation.navigate('PDFView', {
//                   url:
//                     locale === 'en'
//                       ? props.aboutCompanyURL
//                       : props.aboutCompanyURLAr,
//                 })
//               }>
//               {t('Teaser')}
//             </Text>
//           </View>
//         )}

//         {props.financialRatioURL === null ? (
//           <></>
//         ) : (
//           <View
//             style={{
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//               alignItems: 'baseline',
//             }}>
//             <Icon
//               mx={2}
//               mb="1"
//               as={<Ionicons name={'document'} />}
//               color={colors.text}
//               size="lg"></Icon>
//             <Text
//               semibold
//               h5
//               marginTop={sizes.sm}
//               onPress={() =>
//                 navigation.navigate('PDFView', {
//                   url:
//                     locale === 'en'
//                       ? props.financialRatioURL
//                       : props.financialRatioURLAr,
//                 })
//               }>
//               {t('FinancialRatios')}
//             </Text>
//           </View>
//         )}

//         {props.riskURL === null ? (
//           <></>
//         ) : (
//           <View
//             style={{
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//               alignItems: 'baseline',
//             }}>
//             <Icon
//               mx={2}
//               mb="1"
//               as={<Ionicons name={'document'} />}
//               color={colors.text}
//               size="lg"></Icon>
//             <Text
//               semibold
//               h5
//               marginTop={sizes.sm}
//               onPress={() =>
//                 navigation.navigate('PDFView', {
//                   url: locale === 'en' ? props.riskURL : props.riskURLAr,
//                 })
//               }>
//               {t('Risks')}
//             </Text>
//           </View>
//         )}

//         {props.teamURL === null ? (
//           <></>
//         ) : (
//           <View
//             style={{
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//               alignItems: 'baseline',
//             }}>
//             <Icon
//               mx={2}
//               mb="1"
//               as={<Ionicons name={'document'} />}
//               color={colors.text}
//               size="lg"></Icon>
//             <Text
//               semibold
//               h5
//               marginTop={sizes.sm}
//               onPress={() =>
//                 navigation.navigate('PDFView', {
//                   url: locale === 'en' ? props.teamURL : props.teamURLAr,
//                 })
//               }>
//               {t('Team')}
//             </Text>
//           </View>
//         )}

//         {props.prospectusURL === null ? (
//           <></>
//         ) : (
//           <View
//             style={{
//               flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//               alignItems: 'baseline',
//             }}>
//             <Icon
//               mx={2}
//               mb="1"
//               as={<Ionicons name={'document'} />}
//               color={colors.text}
//               size="lg"></Icon>
//             <Text
//               semibold
//               h5
//               marginTop={sizes.sm}
//               onPress={() =>
//                 navigation.navigate('PDFView', {
//                   url:
//                     locale === 'en'
//                       ? props.prospectusURL
//                       : props.prospectusURLAr,
//                 })
//               }>
//               {t('Prospectus')}
//             </Text>
//           </View>
//         )}
//       </NativeBaseProvider>
//     </Block>
//   );
// };

// export default TabDocuments;

import {View, Text} from 'react-native';
import React from 'react';

export default function TabDocuments() {
  return (
    <View>
      <Text>TabDocuments</Text>
    </View>
  );
}
