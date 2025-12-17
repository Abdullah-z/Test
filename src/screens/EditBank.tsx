// import {Alert, ScrollView, View} from 'react-native';
// import React, {useEffect, useState} from 'react';
// import {Block, Button, Input, Text} from '../components';
// import {useData, useTheme, useTranslation} from '../hooks';
// import CommonDataService from '../services/common-data-service';
// import {SERVICE_ROUTE} from '../services/endpoints';

// import {
//   CheckIcon,
//   FormControl,
//   Box,
//   Center,
//   NativeBaseProvider,
//   Select,
//   WarningOutlineIcon,
// } from 'native-base';
// import Loading from '../components/Loading';

// const commonDataService = new CommonDataService();

// const EditBank = () => {
//   const {colors, sizes} = useTheme();
//   const {t} = useTranslation();
//   const [data, setData] = useState();
//   const [IBAN, setIBAN] = useState('');
//   const [Bvalue, setBvalue] = useState();
//   const [loading, setLoading] = useState(false);
//   const {locale} = useTranslation();
//   let cb = {label: t('SelectBank'), value: 0};

//   // console.log(data.banks[0].Name);
//   const fetchBanks = () => {
//     commonDataService.executeApiCall(SERVICE_ROUTE.GET_BANKS).then((res) => {
//       const bankData = JSON.parse(res.data.Content);
//       setData(bankData);
//     });
//   };

//   const handleUpdateCurrentAccount = () => {
//     setLoading(true);
//     commonDataService
//       .executeApiCall(SERVICE_ROUTE.UPDATE_CURRENT_ACCOUNT, {
//         bankId: Bvalue,
//         iban: IBAN,
//       })
//       .then((res) => {
//         setLoading(false);
//         Alert.alert('', res.data.Message, [
//           {
//             text: 'Close',
//             style: 'cancel',
//           },
//         ]);
//       });
//   };

//   useEffect(() => {
//     fetchBanks();
//   }, []);

//   function isValidIBANNumber(input) {
//     //;
//     var CODE_LENGTHS = {
//       AD: 24,
//       AE: 23,
//       AT: 20,
//       AZ: 28,
//       BA: 20,
//       BE: 16,
//       BG: 22,
//       BH: 22,
//       BR: 29,
//       CH: 21,
//       CR: 21,
//       CY: 28,
//       CZ: 24,
//       DE: 22,
//       DK: 18,
//       DO: 28,
//       EE: 20,
//       ES: 24,
//       FI: 18,
//       FO: 18,
//       FR: 27,
//       GB: 22,
//       GI: 23,
//       GL: 18,
//       GR: 27,
//       GT: 28,
//       HR: 21,
//       HU: 28,
//       IE: 22,
//       IL: 23,
//       IS: 26,
//       IT: 27,
//       JO: 30,
//       KW: 30,
//       KZ: 20,
//       LB: 28,
//       LI: 21,
//       LT: 20,
//       LU: 20,
//       LV: 21,
//       MC: 27,
//       MD: 24,
//       ME: 22,
//       MK: 19,
//       MR: 27,
//       MT: 31,
//       MU: 30,
//       NL: 18,
//       NO: 15,
//       PK: 24,
//       PL: 28,
//       PS: 29,
//       PT: 25,
//       QA: 29,
//       RO: 24,
//       RS: 22,
//       SA: 24,
//       SE: 24,
//       SI: 19,
//       SK: 24,
//       SM: 27,
//       TN: 24,
//       TR: 26,
//       AL: 28,
//       BY: 28,
//       CR: 22,
//       EG: 29,
//       GE: 22,
//       IQ: 23,
//       LC: 32,
//       SC: 31,
//       ST: 25,
//       SV: 28,
//       TL: 23,
//       UA: 29,
//       VA: 22,
//       VG: 24,
//       XK: 20,
//     };
//     var iban = String(input)
//         .toUpperCase()
//         .replace(/[^A-Z0-9]/g, ''), // keep only alphanumeric characters
//       code = iban.match(/^([A-Z]{2})(\d{2})([A-Z\d]+)$/), // match and capture (1) the country code, (2) the check digits, and (3) the rest
//       digits;
//     // check syntax and length
//     if (!code || iban.length !== CODE_LENGTHS[code[1]]) {
//       return false;
//     }
//     // rearrange country code and check digits, and convert chars to ints
//     digits = code[3].replace(/[A-Z]/g, function (letter) {
//       return letter.charCodeAt(0) - 55;
//     });
//     //digits = code[3] + "281000";
//     // final check
//     var checkDigit = 98 - mod97(digits + '281000');
//     return checkDigit == code[2];
//   }

//   function mod97(string) {
//     var checksum = string.slice(0, 2),
//       fragment;
//     for (var offset = 2; offset < string.length; offset += 7) {
//       fragment = String(checksum) + string.substring(offset, offset + 7);
//       checksum = parseInt(fragment, 10) % 97;
//     }
//     return checksum;
//   }

//   return (
//     <>
//       {loading ? (
//         <Loading />
//       ) : (
//         <ScrollView>
//           <View style={{margin: sizes.sm}}>
//             <Block card>
//               <View style={{borderBottomWidth: 1, borderBottomColor: 'grey'}}>
//                 <Text
//                   h4
//                   color={colors.heading}
//                   align="center"
//                   marginBottom={sizes.sm}>
//                   {t('UpdateBankAccount')}
//                 </Text>
//               </View>
//               <View>
//                 <View style={{marginTop: sizes.sm}}>
//                   <Input
//                     autoFocus
//                     defaultValue="SA"
//                     autoCapitalize="none"
//                     marginBottom={sizes.sm}
//                     label={t('IBAN')}
//                     placeholder=""
//                     onChangeText={(value) => setIBAN(value)}
//                   />

//                   <Center>
//                     <Box>
//                       <Select
//                         // selectedValue={value}
//                         color={colors.text}
//                         minWidth="full"
//                         accessibilityLabel="Choose Service"
//                         placeholder={t('SelectBank')}
//                         _selectedItem={{
//                           bg: '#d6dfe6',
//                           endIcon: <CheckIcon size="5" />,
//                         }}
//                         mt={1}
//                         onValueChange={(value) => setBvalue(value)}>
//                         {data?.banks.map((index) => {
//                           return (
//                             <Select.Item

//                               label={
//                                 locale === 'ar' ? index.NameArabic : index.Name
//                               }
//                               value={index.Id}
//                               key={index.Id}
//                             />
//                           );
//                         })}
//                       </Select>
//                     </Box>
//                   </Center>

//                   {/* <RNPickerSelect
//                     placeholder={cb}
//                     onValueChange={(value) => setBvalue(value)}
//                     items={
//                       data
//                         ? data.banks.map((index) => {
//                             return {
//                               label: locale === 'ar' ? index.NameArabic : index.Name,
//                               value: index.Id,
//                             };
//                           })
//                         : ''
//                     }
//                   /> */}
//                   {/* <NativeBaseProvider>
//                     <FormControl isRequired>
//                       <FormControl.Label>{t('SelectBank')}</FormControl.Label>
//                       <Select
//                         onValueChange={(value) => setBvalue(value)}
//                         minWidth="340"
//                         accessibilityLabel=""
//                         placeholder={t('SelectBank')}
//                         _selectedItem={{
//                           bg: '#d6dfe6',
//                           endIcon: <CheckIcon size={5} />,
//                         }}
//                         mt="1">
//                         {data?.banks.map((index) => {
//                           return (
//                             <Select.Item
//                               label={
//                                 locale === 'ar' ? index.NameArabic : index.Name
//                               }
//                               value={index.Id}
//                               key={index.Id}
//                             />
//                           );
//                         })}
//                       </Select>
//                       <FormControl.ErrorMessage
//                         leftIcon={<WarningOutlineIcon size="xs" />}>
//                         Please make a selection!
//                       </FormControl.ErrorMessage>
//                     </FormControl>
//                   </NativeBaseProvider> */}
//                   {loading ? (
//                     <Loading />
//                   ) : (
//                     <View
//                       style={{
//                         flexDirection: 'row',
//                         justifyContent: 'center',
//                         marginVertical: sizes.sm,
//                       }}>
//                       <Button
//                         onPress={() => {
//                           isValidIBANNumber(IBAN) === true
//                             ? handleUpdateCurrentAccount()
//                             : Alert.alert('Error', 'Invalid IBAN number', [
//                                 {
//                                   text: 'Close',
//                                   style: 'cancel',
//                                 },
//                               ]);
//                         }}
//                         width={'40%'}
//                         primary
//                         marginHorizontal={sizes.sm}>
//                         <Text bold primary transform="uppercase" color={'#fff'}>
//                           {t('Update')}
//                         </Text>
//                       </Button>
//                     </View>
//                   )}
//                 </View>
//               </View>
//             </Block>
//           </View>
//         </ScrollView>
//       )}
//     </>
//   );
// };

// export default EditBank;

import {View, Text} from 'react-native';
import React from 'react';

export default function EditBank() {
  return (
    <View>
      <Text>EditBank</Text>
    </View>
  );
}
