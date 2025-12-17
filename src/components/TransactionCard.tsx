// import {View} from 'react-native';
// import React from 'react';
// import Block from './Block';
// import Text from './Text';
// import {useTheme} from '../hooks/';
// import {Ionicons} from '@expo/vector-icons';
// import {
//   Box,
//   Center,
//   HStack,
//   Icon,
//   NativeBaseProvider,
//   Pressable,
// } from 'native-base';
// import NumberWithCommas from './NumberWithCommas';

// const TransactionCard = (props) => {
//   const {colors, sizes} = useTheme();

//   return (
//     <>
//       <NativeBaseProvider>
//         <Block
//           card
//           row
//           marginTop={sizes.sm}
//           justify={'center'}
//           style={{width: '100%'}}>
//           <View style={{width: '10%', justifyContent: 'center'}}>
//             <Icon
//               as={
//                 <Ionicons
//                   name={
//                     props.transType === (1 || 3)
//                       ? 'arrow-down-circle'
//                       : 'arrow-up-circle'
//                   }
//                 />
//               }
//               color={props.transType === (1 || 3) ? 'blue.500' : 'red.500'}
//               size="2xl"
//             />
//           </View>

//           <View style={{width: '55%'}}>
//             <Text semibold>{props.remarks}</Text>

//             <Text>
//               {props.creditCard ? 'Credit Card Payment' : 'Wallet Payment'}
//             </Text>
//           </View>

//           <Block col width={'45%'}>
//             <Block align="flex-end" justify="center">
//               <Text semibold>{NumberWithCommas(props.amount)} SAR</Text>
//             </Block>
//             <Block align="flex-end">
//               <Text>{props.date}</Text>
//             </Block>
//           </Block>
//         </Block>
//       </NativeBaseProvider>
//     </>
//   );
// };

// export default TransactionCard;

import {View, Text} from 'react-native';
import React from 'react';

export default function TransactionCard() {
  return (
    <View>
      <Text>TransactionCard</Text>
    </View>
  );
}
