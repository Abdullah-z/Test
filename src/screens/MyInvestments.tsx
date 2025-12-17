// import {ScrollView, View, RefreshControl} from 'react-native';
// import React, {useEffect, useState} from 'react';
// import {Block, Text} from '../components';
// import {useData, useTheme, useTranslation} from '../hooks';
// import {Ionicons} from '@expo/vector-icons';
// import {Icon} from 'native-base';
// import BottomNavigation from './BottomNavigation';
// import CommonDataService from '../services/common-data-service';
// import {SERVICE_ROUTE} from '../services/endpoints';
// import NumberWithCommas from '../components/NumberWithCommas';
// import Loading from '../components/Loading';
// import DisableScreenshot from '../components/DisableScreenshot';
// const MyInvestments = () => {
//   const {colors, fonts, sizes} = useTheme();
//   const {t} = useTranslation();
//   const [myInvestments, setmyInvestments] = useState([]);
//   const commonDataService = new CommonDataService();
//   const [loading, setloading] = useState(false);
//   const {locale} = useTranslation();
//   const [totalEquity, setTotalEquity] = useState(0);
//   const {balance} = useData();
//   const [investment, setInvestment] = useState();
//   const [change, setChange] = useState();
//   const [refreshing, setRefreshing] = React.useState(false);

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setInvestment(0);
//     setTotalEquity(0);
//     fetchMyInvestments();
//     setRefreshing(false);
//   }, []);

//   let TE = 0;
//   let equity = 0;

//   const calculateTotalEquity = (list) => {
//     TE = 0;
//     list.map((index) => {
//       TE = TE + index.price_share * index.TotalShares;
//     });
//     setTotalEquity(TE);
//   };

//   const fetchMyInvestments = () => {
//     setloading(true);
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.INVESTMENT_LIST)
//       .then((res) => {
//         const myInv = JSON.parse(res.data.Content);
//         setmyInvestments(myInv);
//         calculateTotalEquity(myInv);
//         setInvestment(balance + TE);
//         setloading(false);
//       });
//   };

//   useEffect(() => {
//     fetchMyInvestments();
//   }, [balance]);

//   useEffect(() => {}, [totalEquity]);

//   return loading ? (
//     <Loading />
//   ) : (
//     <>
//       <DisableScreenshot />
//       <ScrollView
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         <View style={{marginHorizontal: sizes.sm}}>
//           <View
//             style={{
//               flexDirection: 'row',
//               marginVertical: sizes.sm,

//               justifyContent: 'space-evenly',
//             }}>
//             <Block squareCard marginHorizontal={3}>
//               <Text color={colors.text} h5 semibold center>
//                 {NumberWithCommas(parseFloat(totalEquity).toFixed(0))}
//               </Text>
//               <Text color={colors.text} size={12} center>
//                 {t('total_equity')}
//               </Text>
//             </Block>

//             <Block squareCard marginHorizontal={3}>
//               <Text semibold color={colors.text} h5 center>
//                 {NumberWithCommas(parseFloat(balance).toFixed(0))}
//               </Text>
//               <Text color={colors.text} size={12} center>
//                 {t('cash')}
//               </Text>
//             </Block>

//             <Block squareCard marginHorizontal={3}>
//               <Text semibold color={colors.text} h5 center>
//                 {NumberWithCommas(parseFloat(investment).toFixed(0))}
//               </Text>
//               <Text color={colors.text} size={12} center>
//                 {t('total_investments')}
//               </Text>
//             </Block>
//           </View>

//           <View>
//             <Block>
//               <Text h4 color={colors.heading} marginBottom={sizes.sm}>
//                 {t('MyInvestments')}
//               </Text>

//               {myInvestments?.map((index, num) => {
//                 let weight =
//                   ((index.price_share * index.TotalShares -
//                     index.cost_share * index.TotalShares) /
//                     (index.cost_share * index.TotalShares)) *
//                   100;
//                 equity = index.price_share * index.TotalShares;
//                 return (
//                   <Block
//                     key={num}
//                     card
//                     style={{flexDirection: 'row'}}
//                     marginBottom={sizes.sm}>
//                     <View style={{width: '33%', alignItems: 'flex-start'}}>
//                       <Text h5>
//                         {locale === 'ar'
//                           ? index.ProjectNameAr
//                           : index.ProjectName}
//                       </Text>
//                       <Text>{index.TotalShares} Shares</Text>
//                     </View>
//                     <View style={{flexDirection: 'column', width: '33%'}}>
//                       <View
//                         style={{
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           flexDirection: 'row',
//                         }}>
//                         <Text h5 semibold>
//                           {NumberWithCommas(
//                             index.TotalShares * index.price_share,
//                           )}
//                         </Text>
//                         <Text size={10}> SAR</Text>
//                       </View>
//                       <Text center>
//                         {index.TotalShares}x
//                         {parseFloat(index.price_share).toFixed(2)}
//                       </Text>
//                     </View>

//                     {weight === 0 ? (
//                       <></>
//                     ) : (
//                       <View
//                         style={{
//                           width: '33%',
//                           alignItems: 'center',
//                           justifyContent: 'flex-end',
//                           flexDirection: 'row',
//                         }}>
//                         <Icon
//                           as={
//                             <Ionicons
//                               name={
//                                 weight >= 0
//                                   ? 'caret-up-sharp'
//                                   : 'caret-down-sharp'
//                               }
//                             />
//                           }
//                           color={weight >= 0 ? colors.green : colors.red}
//                           size="lg"
//                           marginRight={1}
//                         />
//                         <Text
//                           color={weight >= 0 ? colors.green : colors.red}
//                           h5>
//                           {weight <= 0
//                             ? parseFloat(weight * -1).toFixed(2)
//                             : parseFloat(weight).toFixed(2)}
//                           %
//                         </Text>
//                       </View>
//                     )}
//                   </Block>
//                 );
//               })}
//             </Block>
//           </View>
//         </View>
//       </ScrollView>
//       <View style={{marginTop: 50}}>
//         <View
//           style={{
//             width: '100%',
//             position: 'absolute',
//             bottom: 0,
//           }}>
//           <BottomNavigation tab={3} />
//         </View>
//       </View>
//     </>
//   );
// };

// export default MyInvestments;

import {View, Text} from 'react-native';
import React from 'react';

export default function MyInvestments() {
  return (
    <View>
      <Text>MyInvestments</Text>
    </View>
  );
}
