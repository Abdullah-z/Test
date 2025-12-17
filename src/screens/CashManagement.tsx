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

import CommonDataService from '../services/common-data-service';
import * as Animatable from 'react-native-animatable';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import NumberWithCommas from '../components/NumberWithCommas';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import {Ionicons} from '@expo/vector-icons';

import moment from 'moment';
import {useNavigation} from '@react-navigation/native';
import DisableScreenshot from '../components/DisableScreenshot';

const CashManagement = () => {
  const {locale} = useTranslation();
  const navigation = useNavigation();
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [transactionData, settransactionData] = useState([]);
  const [loading, setloading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const {balance, IBAN} = useData();
  const [details, setDetails] = useState();
  const [date, setDate] = useState(new Date(1598051730000));
  const [fromDate, setFromDate] = useState(
    moment(new Date()).format('DD-MM-yyyy'),
  );
  const [toDate, setToDate] = useState(moment(new Date()).format('DD-MM-yyyy'));
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);
  const [dateSource, setDateSource] = useState('');

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    fetchTransactions();
    setRefreshing(false);
  }, []);

  const numberWithCommas = (x) => {
    if (x) {
      if (x >= 0) {
        return parseFloat(parseFloat(x.toString()).toFixed(2))
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      } else {
        return `(${parseFloat((-1 * parseFloat(x.toString())).toFixed(2))
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ',')})`;
      }
    } else {
      ('-');
    }
  };

  const fetchTransactions = () => {
    setloading(true);
    commonDataService
      .postRequest(
        'Client_Portal',
        'get_transactions_cash',
        JSON.stringify([fromDate, toDate, 0]),
      )
      .then(
        (res) => {
          console.log('res.data.transactions', JSON.stringify(res));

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

  const getStatusText = (statusId, type) => {
    if (type == 2) {
      switch (statusId) {
        case '1000':
          return 'new';
        case '2000':
          return 'approved_';
        case '2001':
          return 'pending';
        case '2020':
          return 'rejected';
      }
    } else {
      switch (statusId) {
        case '1000':
          return 'new';
        case '2000':
          return 'approved_';
        case '2001':
          return 'pending';
        case '2020':
          return 'rejected';
      }
    }
  };

  useEffect(() => {
    // setFromDate(moment().format('DD-MM-yyyy'));
    // setToDate(moment().format('DD-MM-yyyy'));
    fetchTransactions();
  }, []);

  return loading ? (
    <Loading />
  ) : (
    <>
      <DisableScreenshot />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <Block align={'center'}>
          <Block width={'100%'}>
            <Block color={colors.background} align={'center'}>
              <Block
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  // backgroundColor: '#d6dfe6',
                  width: '100%',
                }}
                paddingVertical={7}
                marginTop={10}
                paddingHorizontal={sizes.sm}>
                <View
                  style={{
                    width: '40%',
                    borderRightWidth: 1,
                    marginRight: sizes.xs,
                    borderRightColor: '#A9A9A9',
                  }}>
                  <Animatable.View
                    duration={600}
                    delay={300}
                    animation={'fadeInLeft'}>
                    <Text h4 bold color={colors.heading}>
                      {t('withdraw_title')}
                    </Text>
                  </Animatable.View>
                </View>

                <View style={{width: '60%'}}>
                  <Animatable.View
                    duration={600}
                    delay={300}
                    animation={'fadeInDown'}>
                    <Block
                      radius={10}
                      style={{
                        // flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        paddingBottom: 15,
                      }}>
                      <Block
                        style={{
                          marginLeft: 1,
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          marginRight: 1,
                        }}>
                        <View style={{width: '35%'}}>
                          <Text semibold>{t('from')}</Text>
                        </View>
                        <View
                          style={{
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                            borderWidth: 1,
                            width: '65%',
                            borderRadius: 4,
                            borderColor: '#ddd',
                          }}>
                          <Text
                            onPress={() => {
                              selectDate('from');
                            }}
                            style={{padding: 7, width: '90%'}}>
                            {fromDate}
                          </Text>
                          <Ionicons
                            name={'chevron-down'}
                            style={{
                              alignSelf: 'center',
                              justifyContent: 'center',
                            }}
                            color={colors.primary}
                            onPress={() => {
                              selectDate('from');
                            }}
                          />
                        </View>
                      </Block>

                      <Block
                        style={{
                          marginTop: sizes.xs,
                          marginLeft: 1,
                          flexDirection:
                            locale === 'ar' ? 'row-reverse' : 'row',
                          marginRight: 1,
                        }}>
                        <View style={{width: '35%'}}>
                          <Text semibold>{t('to')}</Text>
                        </View>
                        <View
                          style={{
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                            flexWidth: 1,
                            width: '65%',
                            borderWidth: 1,

                            borderRadius: 4,
                            borderColor: '#ddd',
                          }}>
                          <Text
                            onPress={() => {
                              selectDate('to');
                            }}
                            style={{padding: 7, width: '90%'}}>
                            {toDate}
                          </Text>
                          <Ionicons
                            name={'chevron-down'}
                            style={{
                              alignSelf: 'center',
                              justifyContent: 'center',
                            }}
                            color={colors.primary}
                            onPress={() => {
                              selectDate('to');
                            }}
                          />
                        </View>
                      </Block>
                    </Block>
                  </Animatable.View>
                </View>
              </Block>
            </Block>

            <Animatable.View
              duration={600}
              delay={300}
              animation={'fadeInRight'}>
              <Block
                margin={sizes.sm}
                radius={4}
                style={{
                  flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                }}>
                <Block>
                  <Button
                    style={{
                      marginRight: locale === 'en' ? 2 : 0,
                      marginLeft: locale === 'ar' ? 2 : 0,
                    }}
                    radius={10}
                    color={colors.primary}
                    onPress={() => {
                      fetchTransactions();
                    }}>
                    <Text color={colors.white}>{t('search')}</Text>
                  </Button>
                </Block>
                <Block>
                  <Button
                    radius={10}
                    onPress={() => {
                      navigation.navigate('Withdraw');
                    }}
                    style={{
                      marginRight: locale === 'ar' ? 2 : 0,
                      marginLeft: locale === 'en' ? 2 : 0,
                    }}
                    danger>
                    <Text bold primary color={'#fff'}>
                      {t('withdraw_')}
                    </Text>
                  </Button>
                </Block>
              </Block>
            </Animatable.View>
            <DateTimePickerModal
              isVisible={show}
              mode="date"
              date={date}
              onConfirm={onChange}
              onCancel={hideDatePicker}
            />
            {transactionData ? (
              transactionData.map((item, number) => {
                return (
                  <Block
                    marginLeft={sizes.sm}
                    marginRight={sizes.sm}
                    marginBottom={7}
                    card
                    radius={4}
                    key={number}
                    style={{
                      borderBottomColor: '#ddd',
                      borderBottomWidth: 1,
                      paddingBottom: 10,
                      paddingTop: 5,
                    }}>
                    <Text bold style={{fontSize: 14}} color={colors.primary}>
                      {item.CR10_ACCOUNT_NO}
                    </Text>
                    <Block
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      }}>
                      <View style={{width: '60%'}}>
                        <Text marginTop={2}>
                          {t('date')}: {item.REQUEST_DATE}
                        </Text>
                      </View>
                      <View style={{width: '40%'}}>
                        <Text marginTop={2}>
                          {t('type')}: {t(item.REQUEST_TYPE_DESC.toLowerCase())}
                        </Text>
                      </View>
                    </Block>
                    <Block
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      }}>
                      <View style={{width: '60%'}}>
                        <Text marginTop={2}>
                          {t('sub_amount')}:{' '}
                          {/* {numberWithCommas(parseFloat(item?.AMOUNT), 2)} */}
                          {`${numberWithCommas(item.AMOUNT)}`}
                        </Text>
                      </View>
                      <View style={{width: '40%'}}>
                        <Text marginTop={2}>
                          {t('status')}:{' '}
                          {item.REQUEST_TYPE_DESC !== 'Deposit'
                            ? t(getStatusText(item.STATUS, 2))
                            : t(getStatusText(item.STATUS, 1))}
                        </Text>
                      </View>
                    </Block>
                  </Block>
                );
              })
            ) : (
              <></>
            )}
            <View style={{height: 50}}></View>
          </Block>
        </Block>
      </ScrollView>
      {/* {loading ? <Loading /> : <></>} */}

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

export default CashManagement;
