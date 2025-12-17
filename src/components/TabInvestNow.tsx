// import {View} from 'react-native';
// import React, {useState} from 'react';
// import Modal from './Modal';
// import Popup from './Popup';
// import Text from './Text';
// import {useTheme, useTranslation, useData} from '../hooks/';
// import Input from './Input';
// import Block from './Block';
// import PaymentControl from './PaymentControl';
// import Button from './Button';
// import {useNavigation} from '@react-navigation/core';
// import {Actionsheet, Box, Center, Flex, Icon, useDisclose} from 'native-base';
// import {Ionicons} from '@expo/vector-icons';
// import Image from './Image';

// const TabInvestNow = (props) => {
//   const {token} = useData();
//   const [numShares, setnumShares] = useState(0);
//   const {colors, sizes} = useTheme();
//   const {t} = useTranslation();
//   const shares = numShares;
//   const total = props.sharePrice * numShares;
//   const navigation = useNavigation();
//   const {isOpen, onOpen, onClose} = useDisclose();

//   let valid;
//   valid = numShares >= props.sharesmin && numShares <= props.sharesmax;

//   return props.allowed === 1 ? (
//     <>
//       <View style={{alignItems: 'center', marginHorizontal: sizes.xs}}>
//         <Block width={'100%'} card marginVertical={sizes.sm}>
//           <Input
//             danger={Boolean(
//               numShares < props.sharesmin || numShares > props.sharesmax,
//             )}
//             success={Boolean(
//               numShares >= props.sharesmin || numShares <= props.sharesmax,
//             )}
//             label={t('Shares')}
//             autoCapitalize="none"
//             keyboardType="decimal-pad"
//             onChangeText={(value) => setnumShares(value)}
//           />
//           <Text size={12} color={colors.heading} marginBottom={sizes.sm}>
//             {t('Minimum') +
//               ': ' +
//               props.sharesmin +
//               ' ' +
//               t('Maximum') +
//               ': ' +
//               props.sharesmax}
//           </Text>
//           <Text size={15} semibold marginBottom={sizes.sm}>
//             {t('SharePrice')}: {props.sharePrice} {t('SAR')}
//           </Text>
//           <Text
//             size={15}
//             semibold
//             paddingTop={sizes.sm}
//             style={{borderTopWidth: 2, borderTopColor: 'grey'}}>
//             {t('Total')}: {total} {t('SAR')}
//           </Text>
//         </Block>
//       </View>

//       <Center>
//         <Actionsheet isOpen={isOpen} onClose={onClose}>
//           <Actionsheet.Content backgroundColor={colors.card}>
//             <Actionsheet.Item
//               backgroundColor={colors.card}
//               startIcon={
//                 <Icon
//                   as={<Ionicons name={'wallet'} />}
//                   color={colors.text}
//                   size="xl"
//                 />
//               }>
//               <Text p bold>
//                 Mekyal Account
//               </Text>
//               <Text p>4886 SAR</Text>
//             </Actionsheet.Item>
//             <Actionsheet.Item
//               backgroundColor={colors.card}
//               startIcon={
//                 <Icon
//                   as={<Ionicons name={'card'} />}
//                   color={colors.text}
//                   size="xl"
//                 />
//               }>
//               <Text p bold>
//                 Online Payment
//               </Text>
//               <View style={{flexDirection: 'row', marginTop: 3}}>
//                 <Image
//                   resizeMode="contain"
//                   source={require('../assets/icons/visa.png')}
//                   width={30}
//                   height={15}
//                   marginHorizontal={3}
//                 />
//                 <Image
//                   resizeMode="contain"
//                   source={require('../assets/icons/masterCard.png')}
//                   width={30}
//                   height={15}
//                   marginHorizontal={3}
//                 />
//                 <Image
//                   resizeMode="contain"
//                   source={require('../assets/icons/mada.png')}
//                   width={30}
//                   height={15}
//                   marginHorizontal={3}
//                 />
//               </View>
//             </Actionsheet.Item>
//           </Actionsheet.Content>
//         </Actionsheet>
//       </Center>
//       <View style={{alignItems: 'center'}}>
//         <PaymentControl
//           projectId={props.id}
//           campaignId={props.campaignId}
//           sharePrice={props.sharePrice}
//           shares={numShares}
//           amount={total}
//           valid={valid}
//           sharesmin={props.sharesmin}
//           sharesmax={props.sharesmax}
//         />
//       </View>
//     </>
//   ) : (
//     <Text h4 color={colors.red} marginTop={sizes.sm} center>
//       {t('Closed')}
//     </Text>
//   );
// };

// export default TabInvestNow;

import {View, Text} from 'react-native';
import React from 'react';

export default function TabInvestNow() {
  return (
    <View>
      <Text>TabInvestNow</Text>
    </View>
  );
}
