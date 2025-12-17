import {
  StyleSheet,
  Platform,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {Block, Button, Input, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import {ScrollView, Swipeable} from 'react-native-gesture-handler';

import CommonDataService, {
  numberWithCommas,
} from '../services/common-data-service';

import Loading from '../components/Loading';

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {Ionicons} from '@expo/vector-icons';
import moment from 'moment';
import DisableScreenshot from '../components/DisableScreenshot';
import * as Animatable from 'react-native-animatable';

import SessionExpiry from './SessionExpiry';

const TransactionHistory = () => {
  const {locale} = useTranslation();
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [transactionData, settransactionData] = useState([]);

  const [searchText, setSearchText] = useState('');
  const [loading, setloading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const {balance, IBAN, isDark} = useData();
  const [details, setDetails] = useState();
  const [date, setDate] = useState(new Date(1598051730000));
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-yyyy'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-yyyy'));
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);
  const [dateSource, setDateSource] = useState('');
  const [datePickerVisibility, setDatePickerVisibility] = useState(false);

  // for 2 time swipe feature

  const [swipeCount, setSwipeCount] = useState(0);
  const swipeableRef = useRef(null);

  const handleSwipeableRightOpen = (id) => {
    setSwipeCount((prev) => {
      const newCount = prev + 1;

      if (newCount === 2) {
        // Trigger the final action
        Alert.alert(t('alert'), t('are_you_sure_delete'), [
          {
            text: t('cancel'),
            style: 'cancel',
          },
          {
            text: t('ok'),
            style: 'cancel',
            onPress: () => Delete_Pending_Req(id),
          },
        ]);
        // Reset counter
        return 0;
      }

      return newCount;
    });
  };

  //-------------------------------

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    fetchTransactions();
    setRefreshing(false);
  }, []);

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

  const Delete_Pending_Req = (id) => {
    setloading(true);
    commonDataService
      .postRequest('Client_Portal', 'delet_transaction', JSON.stringify(id))
      .then(
        (res) => {
          fetchTransactions();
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
    setDatePickerVisibility(false);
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
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const rightSwipeActions = (id) => {
    return (
      <View
        style={{
          backgroundColor: colors.background,
          justifyContent: 'center',
          alignItems: 'flex-end',
          paddingHorizontal: sizes.s,
        }}>
        <TouchableOpacity
          onPress={() =>
            Alert.alert(t('alert'), t('are_you_sure_delete'), [
              {
                text: t('cancel'),
                style: 'cancel',
              },
              {
                text: t('ok'),
                style: 'cancel',
                onPress: () => Delete_Pending_Req(id),
              },
            ])
          }>
          {/* <Icon
            as={Ionicons}
            name="trash-outline"
            size="7"
            color={colors.danger}
          /> */}
          <Ionicons name="trash-outline" color={colors.danger} size={30} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <>
      <DisableScreenshot />
      {/* <Header title={t('withdraw_title')} /> */}
      <SessionExpiry />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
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
                // backgroundColor: '#d6dfe6',
                justifyContent: 'center',
                width: '40%',
                borderRightWidth: locale === 'ar' ? 0 : 1,
                borderLeftWidth: locale === 'ar' ? 1 : 0,
                marginRight: locale === 'ar' ? 0 : sizes.xs,
                marginLeft: locale === 'ar' ? sizes.xs : 0,
                borderRightColor: '#A9A9A9',
                borderLeftColor: '#A9A9A9',
              }}>
              <Animatable.View
                duration={600}
                delay={300}
                animation={'fadeInLeft'}>
                <Text h4 bold color={isDark ? colors.white : colors.heading}>
                  {t('transactionHistoryTitle')}
                </Text>
              </Animatable.View>
            </View>

            <View style={{width: '60%', justifyContent: 'center'}}>
              <Animatable.View
                duration={600}
                delay={300}
                animation={'fadeInDown'}>
                <Block
                  radius={10}
                  style={{
                    // backgroundColor: '#d6dfe6',
                    // flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    paddingBottom: 15,
                  }}>
                  <Block
                    style={{
                      marginLeft: 1,
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      marginRight: 1,
                    }}>
                    <View style={{width: '30%', justifyContent: 'center'}}>
                      <Text semibold>{t('from')}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        borderWidth: 1,
                        width: '70%',

                        borderColor: '#ddd',
                      }}>
                      <Text
                        onPress={() => {
                          selectDate('from');
                        }}
                        style={{padding: 7, width: '85%'}}>
                        {fromDate}
                      </Text>
                      <Ionicons
                        name={'chevron-down'}
                        style={{
                          alignSelf: 'center',
                          justifyContent: 'center',
                        }}
                        color={isDark ? colors.white : colors.primary}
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
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      marginRight: 1,
                    }}>
                    <View style={{width: '30%', justifyContent: 'center'}}>
                      <Text semibold>{t('to')}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        flexWidth: 1,
                        width: '70%',
                        borderWidth: 1,

                        borderColor: '#ddd',
                      }}>
                      <Text
                        onPress={() => {
                          selectDate('to');
                        }}
                        style={{padding: 7, width: '85%'}}>
                        {toDate}
                      </Text>
                      <Ionicons
                        name={'chevron-down'}
                        style={{
                          alignSelf: 'center',
                          justifyContent: 'center',
                        }}
                        color={isDark ? colors.white : colors.primary}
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
          <Block marginHorizontal={sizes.sm} width={'100%'}>
            <Block
              margin={sizes.sm}
              radius={4}
              style={{flexDirection: locale === 'ar' ? 'row-reverse' : 'row'}}>
              <Block>
                <Button
                  color={colors.buttonColor}
                  onPress={() => {
                    fetchTransactions();
                  }}>
                  <Text color={colors.white}>{t('search')}</Text>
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
            {transactionData && !loading ? (
              transactionData.map((item, number) => {
                return (
                  <Animatable.View
                    duration={number * 150}
                    delay={400}
                    animation={'fadeInLeft'}>
                    <Swipeable
                      ref={swipeableRef}
                      onSwipeableRightOpen={() =>
                        handleSwipeableRightOpen(item?.ID)
                      }
                      renderRightActions={() => rightSwipeActions(item?.ID)}
                      enabled={item?.STATUS?.toLowerCase() === 'pending'}>
                      <Block
                        marginLeft={sizes.sm}
                        marginRight={sizes.sm}
                        marginBottom={7}
                        color={colors.card}
                        key={number}
                        style={{overflow: 'hidden'}}>
                        <View
                          style={{
                            height: '100%',
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                          }}>
                          <View
                            style={{
                              padding: sizes.sm,
                              width:
                                item?.STATUS?.toLowerCase() === 'pending'
                                  ? '97%'
                                  : '100%',
                            }}>
                            <Text
                              bold
                              style={{
                                fontSize: 14,
                                borderBottomColor: '#ddd',
                                borderBottomWidth: 1,
                                paddingBottom: 5,
                              }}
                              color={isDark ? colors.white : colors.primary}>
                              {locale === 'ar'
                                ? item.FUNDNAMESEC
                                : item.FUNDNAME}
                            </Text>
                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View style={{width: '55%'}}>
                                <Text marginTop={2}>
                                  {t('transaction_date')}:{' '}
                                  {item.TRANSACTIONDATE}
                                </Text>
                                <Text marginTop={2}>
                                  {t('valuation_date')}: {item.VALUATION_DATE}
                                </Text>
                              </View>
                              <View style={{width: '45%'}}>
                                <Text
                                  marginTop={2}
                                  color={
                                    item?.TRANSACTIONTYPE?.toLowerCase() ===
                                      'rejected' ||
                                    item?.TRANSACTIONTYPE?.toLowerCase() ===
                                      'reject'
                                      ? colors.danger
                                      : item?.TRANSACTIONTYPE?.toLowerCase() ===
                                        'rejected'
                                  }>
                                  {t('type')}:{' '}
                                  {item.TRANSACTIONTYPE
                                    ? t(item.TRANSACTIONTYPE?.toLowerCase())
                                    : '-'}
                                </Text>
                              </View>
                            </Block>

                            <View
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View>
                                <Text marginTop={2}>{t('status')}: </Text>
                              </View>
                              <View>
                                <Text
                                  bold
                                  marginTop={2}
                                  color={
                                    item?.STATUS?.toLowerCase() ===
                                      'rejected' ||
                                    item?.STATUS?.toLowerCase() === 'reject'
                                      ? colors.danger
                                      : item?.STATUS?.toLowerCase() ===
                                        'allocated'
                                      ? colors.success
                                      : colors.text
                                  }>
                                  {t(item.STATUS.toLowerCase())}
                                </Text>
                              </View>
                            </View>

                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View
                                style={{
                                  width: '55%',
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <View>
                                  <Text marginTop={2}>
                                    {t('unit_price_trans')}:{' '}
                                  </Text>
                                </View>
                                <View>
                                  <Text marginTop={2}>
                                    {numberWithCommas(
                                      parseFloat(item.UNIT_PRICE),
                                      2,
                                    )}
                                  </Text>
                                </View>
                              </View>
                            </Block>

                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View
                                style={{
                                  width: '55%',
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <View>
                                  <Text marginTop={2}>
                                    {t('value_trans')}:{' '}
                                  </Text>
                                </View>
                                <View>
                                  <Text marginTop={2}>
                                    {numberWithCommas(
                                      parseFloat(item.VALUEAMOUNT),
                                      2,
                                    )}
                                  </Text>
                                </View>
                              </View>
                            </Block>

                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View
                                style={{
                                  width: '55%',
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <View>
                                  <Text marginTop={2}>{t('fee')}: </Text>
                                </View>
                                <View>
                                  <Text marginTop={2}>
                                    {numberWithCommas(
                                      parseFloat(item.TOTAL_FEE),
                                      2,
                                    )}
                                  </Text>
                                </View>
                              </View>
                            </Block>

                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View
                                style={{
                                  width: '55%',
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <View>
                                  <Text marginTop={2}>{t('vat')}: </Text>
                                </View>
                                <View>
                                  <Text marginTop={2}>
                                    {numberWithCommas(parseFloat(item.VAT), 2)}
                                  </Text>
                                </View>
                              </View>
                            </Block>

                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <View
                                style={{
                                  width: '55%',
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <View>
                                  <Text marginTop={2}>{t('sub_amount')}: </Text>
                                </View>
                                <View>
                                  <Text marginTop={2}>
                                    {numberWithCommas(
                                      parseFloat(item.NETAMOUNT),
                                      2,
                                    )}
                                  </Text>
                                </View>
                              </View>
                            </Block>
                          </View>
                          {item?.STATUS?.toLowerCase() === 'pending' ? (
                            <View
                              style={{
                                overflow: 'hidden',
                                width: '3%',
                                height: '100%',
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: isDark ? '#737373' : '#f3f3f3',
                              }}>
                              {/* <Icon
                                as={Ionicons}
                                name="ellipse"
                                size="2"
                                color={!isDark ? '#cdcdcd' : colors.background}
                              /> */}
                              <Ionicons
                                name="ellipse"
                                size={8}
                                color={!isDark ? '#cdcdcd' : colors.background}
                              />
                              <Ionicons
                                name="ellipse"
                                size={8}
                                color={!isDark ? '#cdcdcd' : colors.background}
                              />
                              <Ionicons
                                name="ellipse"
                                size={8}
                                color={!isDark ? '#cdcdcd' : colors.background}
                              />
                            </View>
                          ) : (
                            <></>
                          )}
                        </View>
                      </Block>
                    </Swipeable>
                  </Animatable.View>
                );
              })
            ) : (
              <></>
            )}
            <View style={{height: 50}}></View>
          </Block>
        </Block>
      </ScrollView>
      {loading ? <Loading /> : <></>}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    padding: 20,
  },
  datePickerStyle: {
    width: 200,
    marginTop: 20,
  },
});

export default TransactionHistory;
