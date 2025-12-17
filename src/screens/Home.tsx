import React, {useState, useEffect} from 'react';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Block, Button, Text} from '../components/';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Alert,
  BackHandler,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomNavigation from './BottomNavigation';
import {useFocusEffect, useNavigation} from '@react-navigation/core';
import OpportunityCard from '../components/OpportunityCard';
import CommonDataService, {
  decryptData,
  USERDATA_KEY,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import * as Animatable from 'react-native-animatable';
import {Ionicons} from '@expo/vector-icons';
import SessionExpiry from './SessionExpiry';
import DisableScreenshot from '../components/DisableScreenshot';
import {GRADIENTS} from '../constants/light';
import CustomAlert from '../components/CustomAlert';

const Home = () => {
  const navigation = useNavigation();
  const commonDataService = new CommonDataService();

  const {t} = useTranslation();
  const {colors, sizes} = useTheme();
  const [refreshing, setRefreshing] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const {
    DBID,
    setUserData,
    cr_Id,
    setBalanceData,
    setHolding,
    isDark,
    show_Alert,
    setShow_Alert,
  } = useData();
  const [clientData, setClientData] = useState();
  const [dashboardData, setDashboardData] = useState<any>({});
  const [showModal, setShowModal] = useState(false);

  const [isExpanded, setIsExpanded] = useState({
    // for collapsible
    portfolio: false,
    transaction: false,
    // --- for Portfolio Calculation
    costValueSum: '',
    totalSum: '',
    totalUnits: '',
    gainLossPerc: '',
    gainLoss: '',
  });

  const pushNotificationkey = 'PushNotificationKey';
  const {locale} = useTranslation();
  const {pushNotifToken} = useData();

  useEffect(() => {
    loadDashboard();
    const unsubscribe = navigation.addListener('focus', () => {
      commonDataService
        .postRequest(
          'Client_Portal',
          'get_dashboard',
          decryptData(cr_Id?.cr01_id),
        )
        .then((res) => {
          setDashboardData(res.data);
          setLoading(false);
        });
    });

    async function getData() {
      setLoading(true);
      commonDataService
        .postRequest('Client_Portal', 'get_client_details', '')
        .then(
          (res) => {
            //setLoading(false);
            if (res?.data?.status == 'true') {
              setClientData(res?.data?.client_data);
              setUserData(res?.data?.client_data);
            } else {
            }
          },
          (error) => {
            setLoading(false);
          },
        );
    }
    getData();
    return () => {
      unsubscribe;
    };
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        setShow_Alert(true);
        //  Alert.alert(t('Logout'), t('logout_popup'), [
        //     {text: t('cancel'), onPress: () => console.log('')},
        //     {
        //       text: t('Logout'),
        //       onPress: async () => {
        //         await AsyncStorage.removeItem(USERDATA_KEY),
        //           navigation.reset({index: 0, routes: [{name: 'Sign In'}]});
        //       },
        //     },
        //   ]);
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => subscription.remove();
    }, [t]),
  );

  const handleSavePushNotification = () => {
    commonDataService
      .executeApiCall(SERVICE_ROUTE.SAVE_PUSH_NOTIFICATION, {
        PN_Token: pushNotifToken,
        Device_Id: '',
        Device_OS: Platform.OS,
        User_Id: DBID,
      })
      .then((res) => {
        res?.data?.Status === 1 ? console.log(res) : console.log(res);
      });
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    loadDashboard();
    setRefreshing(false);
  }, []);

  const loadDashboard = function () {
    setLoading(true);
    commonDataService
      .postRequest('Client_Portal', 'get_dashboard', '')
      .then((res) => {
        if (res) {
          const sumArray = res?.data?.main_portfolio_data.map((item: any) =>
            item.FUND !== 'Cash'
              ? item.AVG_NAV * item.UNITS * item.CURRENCY
              : item.INVENSTMENT,
          );

          let costValueSum = sumArray.reduce((acc, cur) => acc + cur, 0);
          // this.totalUnits = res?.data?.main_portfolio_data.reduce(
          //   (acc: number, item: any) => acc + parseFloat(item.UNITS),
          //   0,
          // );

          console.log(costValueSum, 'costValueSum');
          let totalUnits = res?.data?.main_portfolio_data.reduce(
            (acc: number, item: any) => acc + parseFloat(item.UNITS),
            0,
          );

          const gainLossPercArray = res?.data?.main_portfolio_data.map(
            (fund: any) => {
              const investedValue = fund.AVG_NAV * fund.UNITS;
              return ((fund.INVENSTMENT - investedValue) / investedValue) * 100;
            },
          );
          let gainLoss = res?.data?.main_portfolio_data.reduce(
            (acc: number, fund: any) => {
              const investedValue = fund.AVG_NAV * fund.UNITS;
              return acc + (fund.INVENSTMENT - investedValue);
            },
            0,
          );

          let gainLossPerc = gainLossPercArray.reduce(
            (acc, cur) => acc + cur,
            0,
          );
          let percentageChange =
            this.gainLossPerc > 0
              ? true
              : this.gainLossPerc === 0
              ? null
              : false;

          let transList = res?.data?.transactions;
          if (this.isMobile && transList.length > 5) {
            this.transList = transList.slice(0, 5);
          }

          let portfolioList = res?.data?.main_portfolio_data;
          let totalVal =
            res?.data?.main_portfolio_data_total?.INVEST_TOTAL || 0;

          setBalanceData(totalVal);

          setIsExpanded((c) => ({
            ...c,
            costValueSum,
            totalSum: totalVal,
            totalUnits,
            gainLossPerc,
            gainLoss,
          }));
        }

        setHolding(res?.data?.main_portfolio_data);
        setDashboardData(res?.data);
        setLoading(false);
      });
  };

  // private chartData(): void {
  //   if (this.data) {
  //     const dataSetValue = this.data.main_portfolio_data.map((item: any) => ({
  //       value: item.INVENSTMENT,
  //       name: this.isRTL
  //         ? item.FUNDAR
  //           ? `${this.slice.transform(
  //             item.FUND_NAME_AR + ' - ' + (item.FU28_DESCRIPTION ? item.FU28_DESCRIPTION : '--'),
  //             0,
  //             30
  //           )} (${this.numberPipe.transform(item.INVEST_PERCENT, '.2-2')}%)`
  //           : 'اسم الصندوق'
  //         : item.FUND_NAME
  //           ? `${this.slice.transform(
  //             item.FUND_NAME + ' - ' + (item.FU28_DESCRIPTION ? item.FU28_DESCRIPTION : '--'),
  //             0,
  //             30
  //           )} (${this.numberPipe.transform(item.INVEST_PERCENT, '.2-2')}%)`
  //           : 'Fund Name',
  //     }));

  //     this.chartOptions = {
  //       tooltip: {
  //         trigger: 'item',
  //       },
  //       series: [
  //         {
  //           name: '',
  //           type: 'pie',
  //           radius: '80%',
  //           data: dataSetValue,
  //           emphasis: {
  //             itemStyle: {
  //               shadowBlur: 10,
  //               shadowOffsetX: 0,
  //               shadowColor: 'rgba(0, 0, 0, 0.5)',
  //             },
  //           },
  //         },
  //       ],
  //     };
  //   }
  // }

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
  return loading ? (
    <Loading></Loading>
  ) : (
    <>
      <SessionExpiry />
      <DisableScreenshot />

      {/* logout alert */}

      <CustomAlert Open_Alert={show_Alert} type={'logout'} />
      {/* ----------- */}

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {clientData ? (
          <Animatable.View duration={600} delay={300} animation={'fadeInDown'}>
            <Block
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                backgroundColor: isDark ? colors.black : '#d6dfe6',
              }}
              paddingVertical={7}
              paddingHorizontal={sizes.sm}
              marginTop={sizes.sm}>
              <Text size={12} bold>
                {t('welcome')}{' '}
                {locale === 'ar' ? clientData?.name_sec : clientData?.name}
              </Text>
            </Block>
          </Animatable.View>
        ) : (
          <></>
        )}

        <Block
          align={'center'}
          marginHorizontal={sizes.sm}
          marginVertical={sizes.sm}>
          <Block
            padding={0}
            justify="center"
            paddingBottom={10}
            radius={10}
            width={'100%'}>
            <Text
              bold
              color={isDark ? colors.white : colors.primary}
              style={{
                backgroundColor: isDark ? colors.primary : '#e5eef5',

                padding: 7,
              }}>
              {t('portfolio_investment')}
            </Text>
            <Animatable.View duration={600} delay={300} animation={'fadeIn'}>
              <Block
                card
                gradient={isDark ? GRADIENTS.secondary : GRADIENTS.primary}
                marginTop={15}>
                <Block
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                  }}
                  marginTop={15}>
                  <Block style={{width: '50%'}}>
                    <Text center bold color={colors.white}>
                      {t('cost')}
                    </Text>
                    <Text center semibold marginTop={5} color={colors.white}>
                      {isExpanded?.costValueSum
                        ? numberWithCommas(isExpanded?.costValueSum)
                        : '-'}
                    </Text>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        marginTop: 15,
                        justifyContent: 'center',
                      }}>
                      <Text center bold color={colors.white}>
                        {t('profit_loss')}{' '}
                      </Text>
                      {dashboardData && dashboardData?.fund_positions ? (
                        // <Icon
                        //   as={
                        //     <Ionicons
                        //       name={
                        //         parseFloat(isExpanded?.gainLoss) >= 0
                        //           ? 'caret-up-sharp'
                        //           : 'caret-down-sharp'
                        //       }
                        //     />
                        //   }
                        //   size="sm"
                        //   color={
                        //     parseFloat(isExpanded?.gainLoss) >= 0
                        //       ? colors.green
                        //       : colors.red
                        //   }
                        //   style={{position: 'relative', top: 1}}
                        // />
                        <Ionicons
                          name={
                            parseFloat(isExpanded?.gainLoss) >= 0
                              ? 'caret-up-sharp'
                              : 'caret-down-sharp'
                          }
                          size={16}
                          color={
                            parseFloat(isExpanded?.gainLoss) >= 0
                              ? colors.success
                              : colors.danger
                          }
                          style={{position: 'relative', top: 1}}
                        />
                      ) : (
                        <></>
                      )}
                    </View>
                    <Text
                      center
                      semibold
                      marginTop={5}
                      color={
                        parseFloat(isExpanded?.gainLoss) === 0
                          ? '#444'
                          : parseFloat(isExpanded?.gainLoss) > 0
                          ? colors.success
                          : colors.danger
                      }>
                      {isExpanded?.gainLoss
                        ? numberWithCommas(isExpanded?.gainLoss)
                        : '-'}
                    </Text>
                  </Block>
                  <Block style={{width: '50%'}}>
                    <Text center bold color={colors.white}>
                      {t('current_value_dash')}
                    </Text>
                    <Text center semibold marginTop={5} color={colors.white}>
                      {isExpanded?.totalSum
                        ? numberWithCommas(isExpanded?.totalSum)
                        : '-'}
                    </Text>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                        marginTop: 15,
                        justifyContent: 'center',
                      }}>
                      <Text center bold color={colors.white}>
                        {t('profit_loss_per')}
                      </Text>
                      {isExpanded?.gainLossPerc ? (
                        // <Icon
                        //   as={
                        //     <Ionicons
                        //       name={
                        //         parseFloat(isExpanded?.gainLossPerc) >= 0
                        //           ? 'caret-up-sharp'
                        //           : 'caret-down-sharp'
                        //       }
                        //     />
                        //   }
                        //   size="sm"
                        //   color={
                        //     parseFloat(isExpanded?.gainLossPerc) >= 0
                        //       ? colors.success
                        //       : colors.danger
                        //   }
                        //   style={{position: 'relative', top: 1}}
                        // />

                        <Ionicons
                          name={
                            parseFloat(isExpanded?.gainLossPerc) >= 0
                              ? 'caret-up-sharp'
                              : 'caret-down-sharp'
                          }
                          size={16}
                          color={
                            parseFloat(isExpanded?.gainLossPerc) >= 0
                              ? colors.success
                              : colors.danger
                          }
                          style={{position: 'relative', top: 1}}
                        />
                      ) : (
                        <></>
                      )}
                    </View>
                    <Text
                      center
                      semibold
                      marginTop={5}
                      color={
                        parseFloat(isExpanded?.gainLossPerc) === 0
                          ? '#444'
                          : parseFloat(isExpanded?.gainLossPerc) > 0
                          ? colors.green
                          : colors.red
                      }>
                      {isExpanded?.gainLossPerc
                        ? numberWithCommas(isExpanded?.gainLossPerc)
                        : '-'}
                    </Text>
                  </Block>
                </Block>
              </Block>
            </Animatable.View>
          </Block>

          <Block
            center
            marginTop={sizes.sm}
            radius={4}
            padding={0}
            width={'100%'}>
            <View>
              <TouchableOpacity
                onPress={() =>
                  isExpanded?.portfolio
                    ? setIsExpanded((c) => ({...c, portfolio: false}))
                    : setIsExpanded((c) => ({...c, portfolio: true}))
                }>
                <View
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    backgroundColor: isDark ? colors.primary : '#e5eef5',
                  }}>
                  <View style={{width: '90%'}}>
                    <Text
                      style={{padding: 7}}
                      bold
                      color={isDark ? colors.white : colors.primary}>
                      {t('my-portfolio')}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: '10%',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {dashboardData &&
                      dashboardData?.main_portfolio_data?.length > 2 && (
                        // <Icon
                        //   as={
                        //     <Ionicons
                        //       name={
                        //         isExpanded?.portfolio
                        //           ? 'caret-up-outline'
                        //           : 'caret-down-outline'
                        //       }
                        //     />
                        //   }
                        //   size="md"
                        //   color={isDark ? colors.white : colors.primary}
                        //   style={{position: 'relative', top: 1}}
                        // />
                        <Ionicons
                          name={
                            isExpanded?.portfolio
                              ? 'caret-up-outline'
                              : 'caret-down-outline'
                          }
                          size={16}
                          color={isDark ? colors.white : colors.primary}
                          style={{position: 'relative', top: 1}}
                        />
                      )}
                  </View>
                </View>
              </TouchableOpacity>
              {dashboardData &&
                dashboardData?.main_portfolio_data
                  ?.slice(
                    0,
                    isExpanded?.portfolio
                      ? dashboardData?.main_portfolio_data?.length
                      : 2,
                  )
                  .map((item, index) => {
                    return (
                      <Animatable.View
                        duration={300 * (index + 1)}
                        delay={300}
                        animation={'fadeInRight'}>
                        <Block
                          card
                          marginTop={10}
                          padding={7}
                          style={{
                            width: '100%',
                            paddingBottom: 10,
                            paddingTop: 5,
                          }}>
                          <View
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                              borderBottomWidth: 1,
                              paddingBottom: 5,
                              borderBottomColor: '#ddd',
                            }}>
                            <View
                              style={{
                                justifyContent: 'center',
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <Text
                                bold
                                color={isDark ? colors.white : colors.primary}>
                                {locale === 'ar'
                                  ? item?.FUND_NAME_AR
                                  : item?.FUND_NAME}
                              </Text>
                              <Text
                                bold
                                color={isDark ? colors.white : colors.primary}>
                                {' '}
                                -{' '}
                              </Text>
                              <Text
                                bold
                                color={isDark ? colors.white : colors.primary}>
                                {item?.FU28_DESCRIPTION}
                              </Text>
                            </View>
                          </View>

                          <Block
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Block>
                              <Block row>
                                <Block>
                                  <Text marginTop={2} bold center>
                                    {t('units_trans') + ':'}
                                  </Text>
                                  <Text center marginTop={2}>
                                    {numberWithCommas(item?.UNITS)}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text marginTop={2} bold center>
                                    {t('cost_value') + ':'}
                                  </Text>
                                  <Text center marginTop={2}>
                                    {numberWithCommas(
                                      (
                                        item?.AVG_NAV *
                                        item?.CURRENCY *
                                        item?.UNITS
                                      ).toFixed(2),
                                    )}
                                  </Text>
                                </Block>
                              </Block>
                              <Block row>
                                <Block>
                                  <Text marginTop={2} bold center>
                                    {t('market_value') + ':'}
                                  </Text>
                                  <Text marginTop={2} center>
                                    {numberWithCommas(item?.INVENSTMENT)}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text marginTop={2} bold center>
                                    {t('profit_loss_per') + ':'}
                                  </Text>
                                  <Text center marginTop={2}>
                                    {numberWithCommas(
                                      (
                                        ((item?.INVENSTMENT -
                                          item?.AVG_NAV * item?.UNITS) /
                                          (item?.AVG_NAV * item?.UNITS)) *
                                        100
                                      ).toFixed(2),
                                    )}
                                  </Text>
                                </Block>
                              </Block>
                            </Block>
                          </Block>
                        </Block>
                      </Animatable.View>
                    );
                  })}
            </View>
          </Block>

          <Block
            center
            marginTop={sizes.sm}
            radius={4}
            padding={0}
            width={'100%'}>
            <View>
              <TouchableOpacity
                onPress={() =>
                  isExpanded?.transaction
                    ? setIsExpanded((c) => ({...c, transaction: false}))
                    : setIsExpanded((c) => ({...c, transaction: true}))
                }>
                <View
                  style={{
                    flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                    backgroundColor: isDark ? colors.primary : '#e5eef5',
                  }}>
                  <View style={{width: '90%'}}>
                    <Text
                      style={{padding: 7}}
                      bold
                      color={isDark ? colors.white : colors.primary}>
                      {t('last_10_transactions')}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: '10%',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {dashboardData &&
                      dashboardData?.transactions?.length > 2 && (
                        // <Icon
                        //   as={
                        //     <Ionicons
                        //       name={
                        //         isExpanded?.transaction
                        //           ? 'caret-up-outline'
                        //           : 'caret-down-outline'
                        //       }
                        //     />
                        //   }
                        //   size="md"
                        //   color={isDark ? colors.white : colors.primary}
                        //   style={{position: 'relative', top: 1}}
                        // />
                        <Ionicons
                          name={
                            isExpanded?.transaction
                              ? 'caret-up-outline'
                              : 'caret-down-outline'
                          }
                          size={16}
                          color={isDark ? colors.white : colors.primary}
                          style={{position: 'relative', top: 1}}
                        />
                      )}
                  </View>
                </View>
              </TouchableOpacity>

              {dashboardData &&
                dashboardData?.transactions
                  ?.slice(
                    0,
                    isExpanded?.transaction
                      ? dashboardData?.transactions?.length
                      : 2,
                  )
                  .map((item, index) => (
                    <Animatable.View
                      duration={300 * index}
                      delay={300}
                      animation={'fadeInRight'}>
                      <Block
                        card
                        key={index}
                        marginTop={10}
                        padding={7}
                        style={{
                          width: '100%',

                          paddingBottom: 10,
                          paddingTop: 5,
                        }}>
                        <Text
                          bold
                          color={isDark ? colors.white : colors.primary}
                          style={{
                            borderBottomColor: '#ddd',
                            borderBottomWidth: 1,
                            paddingBottom: 5,
                          }}>
                          {locale === 'ar' ? item?.FUNDNAMEAR : item?.FUNDNAME}
                        </Text>

                        <Block
                          style={{
                            marginBottom: sizes.sm,
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                            justifyContent:
                              locale != 'ar' ? 'flex-start' : 'flex-end',
                          }}>
                          <View>
                            <Text marginTop={sizes.xs} center bold>
                              {t('transaction_date')}{' '}
                            </Text>
                          </View>
                          <View>
                            <Text marginTop={sizes.xs} center>
                              {item?.TRANSACTIONDATE}
                            </Text>
                          </View>
                        </Block>

                        <Block
                          style={{
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                          }}>
                          <Block>
                            <View>
                              <Text marginTop={2} center bold>
                                {t('type')}
                              </Text>
                            </View>
                            <View>
                              <Text marginTop={2} center>
                                {locale === 'ar'
                                  ? item?.TRANSACTIONTYPEAR
                                  : item?.TRANSACTIONTYPE}
                              </Text>
                            </View>
                          </Block>

                          <Block>
                            <View>
                              <Text marginTop={2} center bold>
                                {t('total_amount')}
                              </Text>
                            </View>
                            <View>
                              <Text marginTop={2} center>
                                {item?.NETAMOUNT
                                  ? numberWithCommas(
                                      parseFloat(item?.NETAMOUNT),
                                    )
                                  : '-'}
                              </Text>
                            </View>
                          </Block>

                          <Block>
                            <View>
                              <Text marginTop={2} center bold>
                                {t('status')}
                              </Text>
                            </View>
                            <View>
                              <Text
                                marginTop={2}
                                center
                                color={
                                  item?.STATUS?.toLowerCase() === 'allocated'
                                    ? colors.green
                                    : colors.text
                                }
                                bold={
                                  item?.STATUS?.toLowerCase() === 'allocated'
                                    ? true
                                    : false
                                }>
                                {t(item?.STATUS?.toLowerCase())}
                              </Text>
                            </View>
                          </Block>
                        </Block>
                      </Block>
                    </Animatable.View>
                  ))}
              {/* 
              {isExpanded?.transaction ? (
                dashboardData &&
                dashboardData?.transactions?.map((item, index) => (
                  <Block
                    card
                    key={index}
                    marginTop={10}
                    padding={7}
                    style={{
                      width: '100%',
                      borderBottomColor: '#ddd',
                      borderBottomWidth: 1,
                      paddingBottom: 10,
                      paddingTop: 5,
                    }}>
                    <Text bold color={colors.primary}>
                      {locale === 'ar' ? item?.FUNDNAMEAR : item?.FUNDNAME}
                    </Text>

                    <Block
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      }}>
                      <View style={{width: '60%'}}>
                        <Text marginTop={2}>
                          <Text bold>{t('transaction_date')}:</Text>{' '}
                          {item?.TRANSACTIONDATE}
                        </Text>
                      </View>
                      <View style={{width: '40%'}}>
                        <Text marginTop={2}>
                          <Text bold>{t('type')}:</Text>{' '}
                          {locale === 'ar'
                            ? item?.TRANSACTIONTYPEAR
                            : item?.TRANSACTIONTYPE}
                        </Text>
                      </View>
                    </Block>

                    <Block
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      }}>
                      <View style={{width: '60%'}}>
                        <Text marginTop={2}>
                          <Text bold>{t('total_amount')}:</Text>{' '}
                          {item?.NETAMOUNT
                            ? numberWithCommas(parseFloat(item?.NETAMOUNT))
                            : ''}
                        </Text>
                      </View>
                      <View style={{width: '40%'}}>
                        <Text marginTop={2}>
                          <Text bold>{t('status')}:</Text>{' '}
                          {t(item?.STATUS?.toLowerCase())}
                        </Text>
                      </View>
                    </Block>
                  </Block>
                ))
              ) : (
                <></>
              )} */}
            </View>
          </Block>
          <View style={{height: 50}}></View>
        </Block>
      </ScrollView>
    </>
  );
};

export default Home;
