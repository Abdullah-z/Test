// import React, {useEffect, useState} from 'react';
// import {View, ActivityIndicator} from 'react-native';
// import PDFReader from 'rn-pdf-reader-js-improved';
// import * as FileSystem from 'expo-file-system';
// import {termsPdf} from '../assets/pdfAssets'; // adjust path if needed

// export default function PDFViewLocal() {
//   const [pdfUri, setPdfUri] = useState<string | null>(null);

//   useEffect(() => {
//     const loadPDF = async () => {
//       await termsPdf.downloadAsync();

//       const fileUri = `${FileSystem.documentDirectory}TermsAndCondition.pdf`;

//       const fileInfo = await FileSystem.getInfoAsync(fileUri);
//       if (!fileInfo.exists) {
//         await FileSystem.copyAsync({
//           from: termsPdf.localUri!,
//           to: fileUri,
//         });
//       }

//       setPdfUri(fileUri);
//     };

//     loadPDF();
//   }, []);

//   if (!pdfUri) {
//     return (
//       <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   return (
//     <View style={{flex: 1}}>
//       <PDFReader withPinchZoom source={{uri: pdfUri}} />
//     </View>
//   );
// }
import { View, Text } from 'react-native'
import React from 'react'

export default function PDFViewLocal() {
  return (
    <View>
      <Text>PDFViewLocal</Text>
    </View>
  )
}
