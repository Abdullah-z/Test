// import {View, Text, Alert, StatusBar, Platform} from 'react-native';
// import React, {useState} from 'react';
// import WebView from 'react-native-webview';
// import queryString from 'query-string';
// import {useTheme, useTranslation} from '../hooks';
// import {ScrollView} from 'react-native-gesture-handler';
// import CommonDataService from '../services/common-data-service';
// import {SERVICE_ROUTE} from '../services/endpoints';
// import {Icon} from 'native-base';
// import {Ionicons} from '@expo/vector-icons';

// const PaymentScreen = ({route, navigation}) => {
//   const commonDataService = new CommonDataService();
//   const [webViewVisible, setWebViewVisible] = useState(true);
//   const {url} = route.params;
//   const {colors, fonts, sizes} = useTheme();
//   const [body, setBody] = useState(null);
//   const {t} = useTranslation();

//   let data = null;

//   const paymentConfirmation = () => {
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.PAYMENT_CONFIRMATION, data)
//       .then((res) => {
//         console.log(res.data);
//       });
//   };

//   return (
//     <>
//       <View
//         style={{
//           flex: 1,

//         }}>
//         {webViewVisible ? (
//           <>
//             <WebView
//               source={{
//                 uri: url,
//               }}
//               scalesPageToFit={true}
//               sharedCookiesEnabled={true}
//               automaticallyAdjustContentInsets={true}
//               startInLoadingState={true}
//               renderError={() => null}
//               renderLoading={() => null}
//               onLoadStart={() => setWebViewVisible(true)}
//               // onLoadEnd={() => setWebViewVisible(false)}
//               onShouldStartLoadWithRequest={(event) => {
//                 // console.log(event.url);
//                 var olddata = event.url
//                   ? event.url.split('?')[1]
//                   : window.location.search.slice(1);

//                 // console.log(olddata);
//                 data = queryString.parse(olddata);
//                 console.log(data),
//                   data.ResponseCode === undefined
//                     ? ''
//                     : data.ResponseCode === '000'
//                     ? (setWebViewVisible(false),
//                       paymentConfirmation(),
//                       Alert.alert(
//                         'Payment Successfull',
//                         'Transaction ID: ' + data.TranId,
//                         [
//                           {
//                             text: 'Close',
//                             style: 'default',
//                             onPress: () => navigation.navigate('Home'),
//                           },
//                         ],
//                       ))
//                     : Alert.alert('Error', 'Transaction Failed', [
//                         {
//                           text: 'Close',
//                           style: 'default',
//                           onPress: () => navigation.navigate('Home'),
//                         },
//                       ]);

//                 return true;

//                 // if (event.url.startsWith(config.responseUrl)) {

//                 //   //this.onPaymentComplete(event.url);
//                 //   return false;
//                 // } else {
//                 //   return true;
//                 // }
//               }}
//             />
//           </>
//         ) : (
//           <></>
//         )}
//       </View>
//     </>
//   );
// };

// export default PaymentScreen;

import {View, Text} from 'react-native';
import React from 'react';

export default function PaymentScreen() {
  return (
    <View>
      <Text>PaymentScreen</Text>
    </View>
  );
}
