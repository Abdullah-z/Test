// import {
//   Alert,
//   RefreshControl,
//   ScrollView,
//   StyleSheet,
//   View,
// } from 'react-native';
// import React, {useEffect, useState} from 'react';
// import {Block, Image, Text} from '../components';
// import {useTheme, useTranslation} from '../hooks';
// import {
//   Button,
//   Center,
//   FormControl,
//   HStack,
//   Input,
//   Modal,
//   TextArea,
//   VStack,
// } from 'native-base';
// import CommonDataService from '../services/common-data-service';
// import {SERVICE_ROUTE} from '../services/endpoints';
// import Loading from '../components/Loading';
// import * as FileSystem from 'expo-file-system';
// import * as DocumentPicker from 'expo-document-picker';

// const Complaints = () => {
//   const {locale} = useTranslation();
//   const {colors, fonts, sizes} = useTheme();
//   const {t} = useTranslation();
//   const [modalVisible, setModalVisible] = React.useState(false);
//   const [complaints, setComplaints] = useState([]);
//   const commonDataService = new CommonDataService();
//   const [loading, setloading] = useState(false);
//   const [subject, setSubject] = useState();
//   const [content, setContent] = useState();
//   const [type, setType] = useState();
//   const [refreshing, setRefreshing] = React.useState(false);
//   const [fileData, setFileData] = useState();
//   const [fileID, setFileID] = useState();
//   console.log(fileData);
//   console.log('fileID:' + fileID);

//   let fileBase64 = null;
//   let file = null;

//   let pdf = async () => {
//     file = await DocumentPicker.getDocumentAsync({
//       copyToCacheDirectory: true,
//       multiple: false,
//       type: ['image/*', 'application/pdf'],
//     });

//     setFileData(file);

//     fileBase64 = await FileSystem.readAsStringAsync(file?.uri, {
//       encoding: 'base64',
//     });

//     fileData?.size > 1572864
//       ? Alert.alert('Error', 'Image size exceeds 1.5Mb', [
//           {
//             text: 'Close',
//             style: 'cancel',
//           },
//         ])
//       : commonDataService
//           .executeApiCall(SERVICE_ROUTE.SAVE_DOCUMENT, {
//             FileName: file?.name,
//             ContentType: file?.mimeType,
//             FileContent: fileBase64,
//           })
//           .then((res) => {
//             res.data.Message === 0
//               ? Alert.alert('Error', res.data.Message, [
//                   {
//                     text: 'Close',
//                     style: 'cancel',
//                   },
//                 ])
//               : setFileID(res.data.Content);
//           });
//   };

//   const fetchComplaints = () => {
//     setloading(true);
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.COMPLAINTS_LIST)
//       .then((res) => {
//         const comp = JSON.parse(res.data.Content);
//         setComplaints(comp);
//         setloading(false);
//       });
//   };

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);

//     fetchComplaints();
//     setRefreshing(false);
//   }, []);

//   const handleAddComplaint = () => {
//     setloading(true);
//     setModalVisible(false);
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.ADD_COMPLAINT, {
//         Subject: subject,
//         Descriptiom: content,
//         Type: type,
//         docId: fileID,
//       })
//       .then((res) => {
//         // const mes = JSON.parse(res.data.Message);
//         res.data.Status === 1
//           ? (setloading(false),
//             setContent(''),
//             setSubject(''),
//             setFileData(''),
//             Alert.alert(t('Success'), res.data.Message, [
//               {
//                 text: 'Close',
//                 style: 'cancel',
//               },
//             ]))
//           : console.log(res);
//       });
//   };

//   useEffect(() => {
//     fetchComplaints();
//   }, []);

//   return (
//     <>
//       {loading ? (
//         <Loading />
//       ) : (
//         <ScrollView
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }>
//           <View style={{marginHorizontal: sizes.sm}}>
//             <>
//               <Modal
//                 size={'xl'}
//                 isOpen={modalVisible}
//                 onClose={() => setModalVisible(false)}>
//                 <Modal.Content>
//                   <Modal.Header>
//                     {type === 1 ? t('AddComplaint') : t('AddInquiry')}
//                   </Modal.Header>
//                   <Modal.Body>
//                     <FormControl>
//                       <FormControl.Label>{t('Subject')}</FormControl.Label>
//                       {/* <Input  onChangeText={(value) => setSubject(value)} /> */}
//                       <Input
//                         onChangeText={(value) => setSubject(value)}
//                         variant="outline"
//                         placeholder=""
//                       />
//                     </FormControl>
//                     <FormControl mt="3">
//                       <FormControl.Label>
//                         {type === 1 ? t('Complaint') : t('Inquiry')}
//                       </FormControl.Label>
//                       {/* <Input
//                         onChangeText={(value) => setContent(value)}
//                         numberOfLines={8}
//                         multiline
//                       /> */}
//                       <TextArea
//                         h={20}
//                         placeholder=""
//                         onChangeText={(value) => setContent(value)}
//                       />

//                       {fileData?.uri ? (
//                         <Image
//                           marginTop={sizes.sm}
//                           source={{uri: fileData?.uri}}
//                           style={{width: 100, height: 100}}
//                         />
//                       ) : (
//                         <></>
//                       )}

//                       <Button
//                         marginTop={sizes.xs}
//                         backgroundColor={'#82d4da'}
//                         onPress={pdf}
//                         rounded={'full'}>
//                         <Text color={colors.white}>{t('selectImage')}</Text>
//                       </Button>
//                     </FormControl>
//                   </Modal.Body>
//                   <Modal.Footer>
//                     <Button.Group space={2}>
//                       <Button
//                         backgroundColor={'#555555'}
//                         rounded={'full'}
//                         variant="ghost"
//                         onPress={() => {
//                           setModalVisible(false);
//                           setContent(null);
//                           setSubject(null);
//                           setFileData('');
//                         }}>
//                         <Text color={colors.white}>{t('Cancel')}</Text>
//                       </Button>

//                       <Button
//                         backgroundColor={'#82d4da'}
//                         rounded={'full'}
//                         onPress={() => {
//                           subject && content
//                             ? handleAddComplaint()
//                             : Alert.alert(
//                                 t('Error'),
//                                 'Please enter a valid subject and description',
//                                 [
//                                   {
//                                     text: 'Close',
//                                     style: 'cancel',
//                                   },
//                                 ],
//                               );
//                         }}>
//                         <Text color={colors.white}>{t('Submit')}</Text>
//                       </Button>
//                     </Button.Group>
//                   </Modal.Footer>
//                 </Modal.Content>
//               </Modal>
//               <HStack
//                 space="4"
//                 justifyContent="flex-end"
//                 alignItems="center"
//                 style={{marginVertical: sizes.sm}}>
//                 <Button
//                   rounded={'full'}
//                   backgroundColor={colors.primary}
//                   onPress={() => {
//                     setType(1);
//                     setModalVisible(!modalVisible);
//                   }}>
//                   {t('AddComplaint')}
//                 </Button>

//                 <Button
//                   rounded={'full'}
//                   backgroundColor={colors.primary}
//                   onPress={() => {
//                     setType(2);
//                     setModalVisible(!modalVisible);
//                   }}>
//                   {t('AddInquiry')}
//                 </Button>
//               </HStack>
//             </>
//             <Text color={colors.heading} h4 marginBottom={sizes.sm}>
//               {t('InquiriesComplaints')}
//             </Text>
//             {complaints?.map((index, num) => {
//               return (
//                 <Block card key={num} marginBottom={sizes.sm}>
//                   <View
//                     style={{
//                       flexDirection: 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold>{t('Type')}</Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>
//                         {index?.Type === 1 ? t('Complaint') : t('Inquiry')}
//                       </Text>
//                     </View>
//                   </View>

//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold>{t('Subject')}</Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>{index?.Subject}</Text>
//                     </View>
//                   </View>

//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold>
//                         {' '}
//                         {index.Type === 1 ? t('Complaint') : t('Inquiry')}
//                       </Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>{index?.Descriptiom}</Text>
//                     </View>
//                   </View>
//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold> {t('Status')}</Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>
//                         {locale === 'ar' ? index?.StatusAr : index?.Status}
//                       </Text>
//                     </View>
//                   </View>
//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold> {t('Date')}</Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>{index?.ReceivedDate}</Text>
//                     </View>
//                   </View>
//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold> {t('Resolution')}</Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>{index?.Resoultion}</Text>
//                     </View>
//                   </View>
//                   <View
//                     style={{
//                       flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
//                       justifyContent: 'space-between',
//                     }}>
//                     <View style={{alignItems: 'flex-start'}}>
//                       <Text semibold> {t('ResolutionDate')}</Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'space-between',
//                       }}>
//                       <Text>{index?.ResoultionDateTime}</Text>
//                     </View>
//                   </View>
//                 </Block>
//               );
//             })}
//           </View>
//         </ScrollView>
//       )}
//     </>
//   );
// };

// export default Complaints;
import {View, Text} from 'react-native';
import React from 'react';

export default function Complaints() {
  return (
    <View>
      <Text>Complaints</Text>
    </View>
  );
}
