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

import * as FileSystem from 'expo-file-system';

import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import NumberWithCommas from '../components/NumberWithCommas';
import {useNavigation} from '@react-navigation/native';

import {Ionicons} from '@expo/vector-icons';
import DisableScreenshot from '../components/DisableScreenshot';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalBody,
} from '@/components/ui/modal';

const Reports = ({route}) => {
  const {isDark} = useData();
  const navigation = useNavigation();
  const {locale} = useTranslation();
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const [modalVisible, setModalVisible] = useState({
    visible: false,
    type: 0,
    showDatePicker: false,
  }); //1 for sub, 2 for summary, 3 for statement
  const {colors, sizes} = useTheme();
  const [loading, setloading] = useState(false);
  const [dateSource, setDateSource] = useState('');
  const [date, setDate] = useState(new Date());
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));

  useEffect(() => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    //fetchTransactions();
  }, []);

  // Summary Report
  const summary_Report = async () => {
    setloading(true);
    let user = await getUserDetail();
    let rptData = {
      reportId: 1996,
      reportParameter: ['P_Cr01_Id', 'p_Pf06_Id', 'p_From_Date', 'p_Date'],
      reportValues: [
        `${user.cr01_id}`,
        0,
        `${moment(fromDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
        `${moment(toDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
      ],
    };

    commonDataService.portalReportRequest(rptData).then(
      (res) => {
        setloading(false);

        const blob = res.data;

        // Convert Blob to Base64
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64data = reader.result.split(',')[1];
          const fileUri =
            FileSystem.documentDirectory + 'transaction_report.pdf';

          await FileSystem.writeAsStringAsync(fileUri, base64data, {
            encoding: FileSystem.EncodingType.Base64,
          });

          navigation.navigate('PDFView', {
            url: fileUri,
          });

          // Ready to render in PDFReader
        };

        reader.readAsDataURL(blob);
      },
      (err) => {
        setloading(false);
        console.log('Error in Report' + JSON.stringify(err));
      },
    );
    // } catch (ex) {
    //   console.log('Response Report' + JSON.stringify(ex));
    //   setloading(false);
    //   console.log(ex);
    // }
  };

  //Statement Report
  // Statement Report
  const statement_Report = async () => {
    setloading(true);
    let user = await getUserDetail();

    let rptData = {
      reportId: 1203,
      reportParameter: [
        'P_Cr01_Id',
        'p_Pf06_Id',
        'p_Cr01_Id_Exclude',
        'p_Clause',
        'InstanceName',
        'p_Hide_Zero',
        'p_From_Date',
        'p_To_Date',
        'p_Fu06_Id',
      ],
      reportValues: [
        `${user.cr01_id}`,
        '0',
        '0',
        '',
        'D',
        '0',
        `${moment(fromDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
        `${moment(toDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
        '0',
      ],
    };

    try {
      const res = await commonDataService.portalReportRequest(rptData);

      const blob = res.data;
      const reader = new FileReader();

      reader.onloadend = async () => {
        const base64data = reader.result.split(',')[1];
        const fileUri = FileSystem.documentDirectory + 'statement_report.pdf';

        await FileSystem.writeAsStringAsync(fileUri, base64data, {
          encoding: FileSystem.EncodingType.Base64,
        });

        setloading(false);

        // Navigate to your PDF viewer screen
        navigation.navigate('PDFView', {
          url: fileUri,
        });
      };

      reader.readAsDataURL(blob);
    } catch (err) {
      setloading(false);
      console.log('Error in Statement Report:', err);
    }
  };

  //
  const subred_Report = async () => {
    console.log('entered');
    setloading(true);

    let user = await getUserDetail();

    let rptData = {
      reportId: 1995,
      reportParameter: ['P_Cr01_Id', 'p_Pf06_Id', 'p_From_Date', 'p_Date'],
      reportValues: [
        `${user.cr01_id}`,
        0,
        `${moment(fromDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
        `${moment(toDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
      ],
    };

    try {
      commonDataService.portalReportRequest(rptData).then(
        (res) => {
          // Convert Blob to Base64
          setloading(false);
          const blob = res.data;
          const reader = new FileReader();
          reader.onloadend = async () => {
            const base64data = reader.result.split(',')[1];
            const fileUri =
              FileSystem.documentDirectory + 'transaction_report.pdf';

            await FileSystem.writeAsStringAsync(fileUri, base64data, {
              encoding: FileSystem.EncodingType.Base64,
            });

            navigation.navigate('PDFView', {
              url: fileUri,
            });
          };
          reader.readAsDataURL(blob);
        },
        (err) => {
          setloading(false);
        },
      );
    } catch (ex) {
      setloading(false);
    }
  };

  // Subred report
  // const subred_Report = async () => {
  //   setloading(true);
  //   let user = await getUserDetail();
  //   let rptData = {
  //     reportId: 1203,
  //     reportParameter: [
  //       'P_Cr01_Id',
  //       'p_Pf06_Id',
  //       'p_Cr01_Id_Exclude',
  //       'p_Clause',
  //       'InstanceName',
  //       'p_Hide_Zero',
  //       'p_From_Date',
  //       'p_To_Date',
  //       'p_Fu06_Id',
  //     ],
  //     reportValues: [
  //       `${user.cr01_id}`,
  //       '0',
  //       '0',
  //       '',
  //       'D',
  //       '0',
  //       `${moment(fromDate).format('DD-MMM-YYYY')}`,
  //       `${moment(toDate).format('DD-MMM-YYYY')}`,
  //       '0',
  //     ],
  //   };
  //   this.bLoading = true;
  //   try {
  //     this.commonDataService.reportRequest(rptData).subscribe(
  //       (res) => {
  //         let link = document.createElement('a');
  //         link.href = URL.createObjectURL(res);
  //         link.download = `${this.translateService.translateText(
  //           'amount_report',
  //         )}_${moment(new Date()).format('DD_MM_YYYY_hhmmss')}.pdf`;
  //         link.click();
  //         this.bLoading = false;
  //       },
  //       (err) => {
  //         this.bLoading = false;
  //       },
  //     );
  //   } catch (ex) {
  //     console.log(ex);
  //   }
  // };

  const loadReport = async () => {
    setloading(true);
    let user = await getUserDetail();

    let rptData = {
      reportId: 1932,
      reportParameter: [
        'P_Cr01_Id',
        'p_Pf06_Id',
        'p_Cr01_Id_Exclude',
        'p_Clause',
        'p_Rep_Type',
        'p_Hide_Zero',
        'p_From_Date',
        'p_To_Date',
        'p_Fu06_Id',
        'p_Cr10_Id',
        'p_Cash_Bal',
        'p_Investment',
        'p_Cr00_Id',
        'P_ACCTYPE_ID',
        'P_Categories_ID',
        'p_rep_run_from',
      ],
      reportValues: [
        `${user.cr01_id}`,
        '1948',
        '0',
        '',
        'D',
        '0',
        `${moment(fromDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
        `${moment(toDate, 'DD-MM-YYYY').format('DD-MMM-YYYY')}`,
        '0',
        '0',
        '3',
        '3',
        '0',
        '-1',
        '-1',
        '0',
      ],
    };

    commonDataService.portalReportRequest(rptData).then(
      (res) => {
        setloading(false);
        const fr = new FileReader();
        // fr.onload = async () => {
        //   let fileName = `Holding_Report_${moment(new Date()).format(
        //     'DD_MM_YYYY_hhmmss',
        //   )}.pdf`;
        //   const fileUri = `${
        //     FileSystem.documentDirectory
        //   }/Holding_Report__${moment(new Date()).format(
        //     'DD_MM_YYYY_hhmmss',
        //   )}.pdf`;

        //   await FileSystem.writeAsStringAsync(
        //     fileUri,
        //     fr.result.split(',')[1],
        //     {encoding: FileSystem.EncodingType.Base64},
        //   ).then(() => {
        //     navigation.navigate('PDFView', {
        //       url: fileUri,
        //     });
        //   });
        // };
        // fr.readAsDataURL(res.data);
      },
      (err) => {
        console.log(err);
        setloading(false);
      },
    );
  };

  const selectDate = (source) => {
    setDateSource(source);
    if (source === 'from') {
      setDate(moment(fromDate, 'DD-MM-YYYY').toDate());
    } else {
      setDate(moment(toDate, 'DD-MM-YYYY').toDate());
    }
    setModalVisible((c) => ({...c, showDatePicker: true}));
  };

  const hideDatePicker = () => {
    setModalVisible((c) => ({...c, showDatePicker: false}));
  };

  const onChange = (selectedDate) => {
    const currentDate = selectedDate || date;
    setModalVisible((c) => ({...c, showDatePicker: false}));
    setDate(currentDate);
    if (dateSource == 'from') {
      setFromDate(moment(currentDate).format('DD-MM-yyyy'));
    } else {
      setToDate(moment(currentDate).format('DD-MM-yyyy'));
    }
    //fetchTransactions();
  };

  return (
    <>
      <DisableScreenshot />

      <ScrollView>
        <Modal
          isOpen={modalVisible?.visible}
          onClose={() => setModalVisible((x) => ({...x, visible: false}))}
          size="md">
          <ModalBackdrop />
          <ModalContent
            style={{
              borderRadius: 0,
              width: '90%',
              maxWidth: 500,
              alignSelf: 'center',
              justifyContent: 'center',
              marginVertical: 'auto',
            }}>
            <ModalBody style={{padding: 0}}>
              {/* Header */}
              <Text h5 bold color={colors.text} style={{marginBottom: 10}}>
                {modalVisible?.type === 1
                  ? t('sub_Red_Report')
                  : modalVisible?.type === 2
                  ? t('dealing_Summary_Report')
                  : modalVisible?.type === 3
                  ? t('statement_Account_Report')
                  : ''}
              </Text>

              {/* From Date */}
              <Text color={colors.text} semibold>
                {t('from')}
              </Text>
              <View
                style={{
                  borderColor: colors.gray,
                  borderWidth: 1,
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  marginBottom: 12,
                }}>
                <Text
                  color={colors.text}
                  onPress={() => selectDate('from')}
                  style={{padding: 7, width: '90%'}}>
                  {fromDate}
                </Text>
                <Ionicons
                  name="chevron-down"
                  style={{alignSelf: 'center', justifyContent: 'center'}}
                  color={colors.text}
                  onPress={() => selectDate('from')}
                />
              </View>

              {/* To Date */}
              <Text color={colors.text} semibold>
                {t('to')}
              </Text>
              <View
                style={{
                  borderColor: colors.gray,
                  borderWidth: 1,
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}>
                <Text
                  color={colors.text}
                  onPress={() => selectDate('to')}
                  style={{padding: 7, width: '90%'}}>
                  {toDate}
                </Text>
                <Ionicons
                  name="chevron-down"
                  style={{alignSelf: 'center', justifyContent: 'center'}}
                  color={colors.text}
                  onPress={() => selectDate('to')}
                />
              </View>

              {/* Footer Buttons */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 20,
                }}>
                <Button
                  color={colors.gray}
                  style={{
                    width: '48%',
                  }}
                  onPress={() =>
                    setModalVisible((x) => ({...x, visible: false}))
                  }>
                  <Text bold color={colors.black}>
                    {t('cancel')}
                  </Text>
                </Button>

                <Button
                  primary
                  style={{
                    width: '48%',
                  }}
                  onPress={() => {
                    setModalVisible((x) => ({...x, visible: false}));
                    modalVisible?.type === 1
                      ? subred_Report()
                      : modalVisible?.type === 2
                      ? summary_Report()
                      : modalVisible?.type === 3
                      ? statement_Report()
                      : '';
                  }}>
                  <Text bold color={colors.white}>
                    {t('download')}
                  </Text>
                </Button>
              </View>
            </ModalBody>
          </ModalContent>
        </Modal>

        <DateTimePickerModal
          isVisible={modalVisible?.showDatePicker}
          mode="date"
          date={date}
          onConfirm={onChange}
          onCancel={hideDatePicker}
        />

        <Block style={{}} color={colors.background}>
          <Block color={colors.background} align={'center'}>
            {/* <Block
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                backgroundColor: isDark ? colors.black : '#d6dfe6',
                width: '100%',
              }}
              paddingVertical={7}
              marginTop={10}
              paddingHorizontal={sizes.sm}>
              <Text h5 bold color={colors.heading}>
                {t('reports')}
              </Text>
            </Block> */}
          </Block>

          <Block marginVertical={sizes.sm} marginHorizontal={sizes.sm}>
            <View
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                borderBottomWidth: 0,
                borderBottomColor: '#ddd',
              }}></View>
          </Block>

          <Block
            style={{
              flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
              marginLeft: 10,
              marginRight: 10,
              marginTop: 10,
            }}>
            <Button
              onPress={() => {
                setModalVisible((x) => ({...x, visible: true, type: 1}));
              }}>
              <Block
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}
                card>
                <View style={{width: '95%'}}>
                  <Text bold>{t('sub_Red_Report')}</Text>
                </View>
                <View style={{width: '5%'}}>
                  <Text bold>
                    <Ionicons
                      name={
                        locale === 'ar'
                          ? 'chevron-back-outline'
                          : 'chevron-forward-outline'
                      }
                      size={24}
                    />
                  </Text>
                </View>
              </Block>
            </Button>
          </Block>

          {/* <Block
            style={{
              flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
              marginLeft: 10,
              marginRight: 10,
              marginTop: 10,
            }}>
            <Button
              onPress={() => {
                setModalVisible((x) => ({...x, visible: true, type: 2}));
              }}>
              <Block
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}
                card>
                <View style={{width: '95%'}}>
                  <Text bold>{t('dealing_Summary_Report')}</Text>
                </View>
                <View style={{width: '5%'}}>
                  <Text bold>
                    <Ionicons
                      name={
                        locale === 'ar'
                          ? 'chevron-back-outline'
                          : 'chevron-forward-outline'
                      }
                      size={24}
                    />
                  </Text>
                </View>
              </Block>
            </Button>
          </Block> */}

          <Block
            style={{
              flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
              marginLeft: 10,
              marginRight: 10,
              marginTop: 10,
            }}>
            <Button
              onPress={() => {
                setModalVisible((x) => ({...x, visible: true, type: 3}));
              }}>
              <Block
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}
                card>
                <View style={{width: '95%'}}>
                  <Text bold>{t('statement_Account_Report')}</Text>
                </View>
                <View style={{width: '5%'}}>
                  <Text bold>
                    <Ionicons
                      name={
                        locale === 'ar'
                          ? 'chevron-back-outline'
                          : 'chevron-forward-outline'
                      }
                      size={24}
                    />
                  </Text>
                </View>
              </Block>
            </Button>
          </Block>
        </Block>
      </ScrollView>
      {loading ? <Loading /> : <></>}
      {/* <View style={{marginTop: 50}}>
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

export default Reports;
