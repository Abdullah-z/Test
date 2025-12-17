import {
  Platform,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Block, Button, Input, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import {ScrollView} from 'react-native-gesture-handler';

import CommonDataService, {
  getUserDetail,
  numberWithCommas,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import NumberWithCommas from '../components/NumberWithCommas';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {Ionicons} from '@expo/vector-icons';
import moment from 'moment';

import * as FileSystem from 'expo-file-system';
import {useNavigation} from '@react-navigation/native';
import {StorageAccessFramework} from 'expo-file-system';
import DisableScreenshot from '../components/DisableScreenshot';

const TransactionHistoryReport = () => {
  const navigation = useNavigation();
  const {locale} = useTranslation();
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [transactionData, settransactionData] = useState([]);
  const [loading, setloading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const {balance, IBAN} = useData();
  const [details, setDetails] = useState();
  const [date, setDate] = useState(new Date(1598051730000));
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);
  const [dateSource, setDateSource] = useState('');

  const fetchTransactions = () => {
    setloading(true);
    commonDataService
      .postRequest(
        'Client_Portal',
        'get_transactions',
        JSON.stringify([fromDate, toDate, 0]),
      )
      .then(
        (res) => {
          settransactionData(res.data.transactions);
          setloading(false);
        },
        (error) => {
          setloading(false);
        },
      );
  };

  const selectDate = (source) => {
    setDateSource(source);
    if (source === 'from') {
      setDate(moment(fromDate, 'DD-MM-yyyy').toDate());
    } else {
      setDate(moment(toDate, 'DD-MM-yyyy').toDate());
    }
    setShow(true);
  };

  const hideDatePicker = () => {
    setShow(false);
  };

  const onChange = (selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(false);
    setDate(currentDate);
    if (dateSource == 'from') {
      setFromDate(moment(currentDate).format('DD-MM-yyyy'));
    } else {
      setToDate(moment(currentDate).format('DD-MM-yyyy'));
    }
    //fetchTransactions();
  };

  const loadReport = async () => {
    setloading(true);
    let user = await getUserDetail();

    let trnReport = {
      reportId: 1134,
      customerName: user.name,
      customerNo: user.crm_no,
      fromDate: moment(fromDate, 'DD-MM-yyyy').format('DD-MMM-YYYY'),
      toDate: moment(toDate, 'DD-MM-yyyy').format('DD-MMM-YYYY'),
      A: await commonDataService.getKey('Client_Portal', 'get_transactions'),
      ARGS: JSON.stringify([
        moment(fromDate, 'DD-MM-yyyy').format('DD-MMM-YYYY'),
        moment(toDate, 'DD-MM-yyyy').format('DD-MMM-YYYY'),
        0,
      ]),
    };

    commonDataService.portalReportRequest(trnReport).then(
      (res) => {
        //console.log(res);
        setloading(false);
        const fr = new FileReader();
        fr.onload = async () => {
          // const permissions = await StorageAccessFramework.requestDirectoryPermissionsAsync();
          // if (!permissions.granted) {
          //   return;
          // }

          let fileName = `Transaction_History_${moment(new Date()).format(
            'DD_MM_YYYY_hhmmss',
          )}.pdf`;

          const fileUri = `${
            FileSystem.documentDirectory
          }/Transaction_History__${moment(new Date()).format(
            'DD_MM_YYYY_hhmmss',
          )}.pdf`;

          await FileSystem.writeAsStringAsync(
            fileUri,
            fr.result.split(',')[1],
            {encoding: FileSystem.EncodingType.Base64},
          ).then(() => {
            navigation.navigate('PDFView', {
              url: fileUri,
            });
          });

          // try {

          //   await StorageAccessFramework.createFileAsync(permissions.directoryUri, fileName, 'application/pdf')
          //     .then(async (uri) => {
          //       await FileSystem.writeAsStringAsync(uri, fr.result.split(',')[1], { encoding: FileSystem.EncodingType.Base64 }).then(()=>{

          //         navigation.navigate('PDFView', {
          //           url:
          //             uri
          //         })
          //       });

          //     })
          //     .catch((e) => {
          //       console.log(e);
          //     });
          // } catch (e) {
          //   throw new Error(e);
          // }

          // await FileSystem.writeAsStringAsync(fileUri, fr.result.split(',')[1], { encoding: FileSystem.EncodingType.Base64 });
          // //Sharing.shareAsync(fileUri);

          // navigation.navigate('PDFView', {
          //   url:
          //     fileUri
          // })
        };

        fr.readAsDataURL(res.data);
      },
      (err) => {
        console.log(err);
        setloading(false);
      },
    );
  };

  useEffect(() => {
    setFromDate(moment().format('DD-MM-yyyy'));
    setToDate(moment().format('DD-MM-yyyy'));
    //fetchTransactions();
  }, []);

  return (
    <>
      <DisableScreenshot />
      <ScrollView>
        <Block color={colors.background} align={'center'}>
          <Block marginHorizontal={sizes.sm} width={'100%'}>
            <Block color={colors.background} align={'center'}>
              <Block
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  backgroundColor: '#d6dfe6',
                  width: '100%',
                }}
                paddingVertical={7}
                marginTop={10}
                paddingHorizontal={sizes.sm}>
                <Text h5 bold color={colors.heading}>
                  {t('transaction-history')}
                </Text>
              </Block>
            </Block>
            <Block
              card
              margin={sizes.sm}
              radius={4}
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                paddingBottom: 15,
              }}>
              <Block style={{marginLeft: 1, marginRight: 1}}>
                {/* <TouchableOpacity onPress={() => { selectDate('from') }}> */}
                <Text semibold>{t('from')}</Text>
                <View
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    borderWidth: 1,
                    borderRadius: 4,
                    borderColor: '#ddd',
                  }}>
                  {/* <Input
                      value={fromDate}

                      autoCapitalize="none"
                      
                      // label={t('from')}
                      disabled
                      style={{ borderRadius: 0, borderWidth:0, width:'100%' }}
                    /> */}
                  {/* <Button style={{ borderRadius: 0, }} onPress={() => { selectDate('from') }}>
                    <Ionicons
                      name={'calendar'}
                      size={sizes.socialIconSize}
                      color={colors.primary}
                    />
                  </Button> */}
                  <Text
                    onPress={() => {
                      selectDate('from');
                    }}
                    style={{padding: 7, width: '90%'}}>
                    {fromDate}
                  </Text>
                  <Ionicons
                    name={'chevron-down'}
                    style={{alignSelf: 'center', justifyContent: 'center'}}
                    color={colors.primary}
                    onPress={() => {
                      selectDate('from');
                    }}
                  />
                </View>
                {/* </TouchableOpacity> */}
              </Block>

              <Block style={{marginLeft: 1, marginRight: 1}}>
                {/* <TouchableOpacity onPress={() => { selectDate('to') }}>
                    <Input
                      value={toDate}

                      autoCapitalize="none"
                      marginBottom={sizes.m}
                      label={t('to')}
                      disabled
                    />
                  </TouchableOpacity> */}

                <Text semibold>{t('to')}</Text>
                <View
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    flexWidth: 1,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderColor: '#ddd',
                  }}>
                  {/* <Button style={{ borderRadius: 0, }} onPress={() => { selectDate('to') }}>
                    <Ionicons
                      name={'calendar'}
                      size={sizes.socialIconSize}
                      color={colors.primary}
                    />
                  </Button> */}
                  <Text
                    onPress={() => {
                      selectDate('to');
                    }}
                    style={{padding: 7, width: '90%'}}>
                    {toDate}
                  </Text>
                  <Ionicons
                    name={'chevron-down'}
                    style={{alignSelf: 'center', justifyContent: 'center'}}
                    color={colors.primary}
                    onPress={() => {
                      selectDate('to');
                    }}
                  />
                </View>
              </Block>
            </Block>
            <Block
              margin={sizes.sm}
              radius={4}
              style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
              <Block>
                <Button
                  radius={4}
                  color={colors.primary}
                  onPress={() => {
                    loadReport();
                  }}>
                  <Text color={colors.white}>{t('view_report')}</Text>
                </Button>
              </Block>
            </Block>
            <DateTimePickerModal
              isVisible={show}
              mode="date"
              date={date}
              onConfirm={onChange}
              onCancel={hideDatePicker}
            />
            {/* {show && (
              <DateTimePicker
                testID="dateTimePicker"
                timeZoneOffsetInMinutes={0}
                value={date}
                mode={'date'}
                is24Hour={true}
                display="default"
                onChange={onChange}

              />
            )} */}
          </Block>
        </Block>
      </ScrollView>
      {loading ? <Loading /> : <></>}

      {/* <View style={{ marginTop: 50 }}>
        <View
          style={{
            width: '100%',
            position: 'absolute',
            bottom: 0,
          }}>
          <BottomNavigation tab={2} />
        </View>
      </View> */}
    </>
  );
};

export default TransactionHistoryReport;
