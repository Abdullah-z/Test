import {Platform, RefreshControl, TextInput, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Block, Button, Input, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import {ScrollView} from 'react-native-gesture-handler';

import CommonDataService, {
  decryptData,
  numberWithCommas,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import Image from '../components/Image';
import NumberWithCommas from '../components/NumberWithCommas';
import {useNavigation} from '@react-navigation/native';
import DisableScreenshot from '../components/DisableScreenshot';
import * as Animatable from 'react-native-animatable';
import Header from '../components/Header';

const FundWatch = () => {
  const navigation = useNavigation();
  const {locale} = useTranslation();
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const {icons, colors, sizes} = useTheme();
  const [transactionData, settransactionData] = useState([]);
  const [loading, setloading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const {balance, IBAN, userData, cr_Id, isDark} = useData();
  const [details, setDetails] = useState();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    get_Fund_Details();
    setRefreshing(false);
  }, []);

  const get_Fund_Details = () => {
    setloading(true);
    commonDataService
      .postRequest('Fund_Watch', 'get_funds', decryptData(cr_Id?.cr01_id))
      .then(
        (res) => {
          settransactionData(res.data);
          setloading(false);
        },
        (error) => {
          setloading(false);
        },
      );
  };

  useEffect(() => {
    get_Fund_Details();
  }, []);

  return (
    <>
      <DisableScreenshot />
      {/* <Header /> */}
      {loading ? (
        <Loading />
      ) : (
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          <Block color={colors.background} align={'center'}>
            {/* <Block
            style={{
              flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
              backgroundColor: '#d6dfe6',
              width: '100%',
            }}
            paddingVertical={7}
            marginTop={10}
            paddingHorizontal={sizes.sm}>
            <Text bold h5 color={colors.heading}>
              {t('fund-watch_')}
            </Text>
          </Block> */}
            <Block style={{width: '100%', paddingLeft: 15, paddingRight: 15}}>
              {transactionData ? (
                transactionData.map((item, number) => {
                  return (
                    <Animatable.View
                      duration={(number + 1) * 200}
                      delay={500}
                      animation={'fadeInRight'}>
                      <Block
                        card
                        key={number}
                        marginTop={10}
                        style={{
                          width: '100%',
                          borderBottomColor: '#ddd',
                          borderBottomWidth: 1,
                          paddingBottom: 10,
                          paddingTop: 5,
                        }}>
                        <View
                          style={{
                            flexDirection:
                              locale === 'ar' ? 'row-reverse' : 'row',
                            width: '100%',
                            borderBottomWidth: 1,
                            paddingBottom: 5,
                            borderBottomColor: '#ddd',
                          }}>
                          <Text
                            style={{fontSize: 13}}
                            bold
                            color={isDark ? colors.white : colors.primary}>
                            {locale === 'ar'
                              ? item.SEC_NAME
                                ? item.SEC_NAME
                                : item.NAME
                              : item.NAME}
                            {' - '}
                            {locale === 'ar'
                              ? item.UNIT_CLASS
                                ? item.UNIT_CLASS
                                : item.UNIT_CLASS
                              : item.UNIT_CLASS}
                          </Text>
                        </View>

                        <Block>
                          <Block
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',
                            }}>
                            <Block
                              style={{
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                              }}>
                              <Block>
                                <Block>
                                  <Text semibold center>
                                    {t('current_unit_price')}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text center>
                                    {item.LAST_NAV
                                      ? numberWithCommas(item.LAST_NAV, 2)
                                      : ''}
                                  </Text>
                                </Block>
                              </Block>
                              <Block>
                                <Block>
                                  <Text semibold center>
                                    {t('last_nav_date')}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text center>{item.LAST_NAV_DATE}</Text>
                                </Block>
                              </Block>
                              <Block>
                                <Block>
                                  <Text semibold center>
                                    {t('risk')}
                                  </Text>
                                </Block>
                                <Block>
                                  <Text center>
                                    {item.PF132_RISK === 'Low Risk'
                                      ? t('low')
                                      : item.PF132_RISK === 'Medium Risk'
                                      ? t('medium')
                                      : item.PF132_RISK === 'High Risk'
                                      ? t('high')
                                      : t('NA')}
                                  </Text>
                                </Block>
                              </Block>
                            </Block>
                          </Block>
                          <Block
                            style={{
                              flexDirection:
                                locale === 'ar' ? 'row-reverse' : 'row',

                              // borderTopWidth: 1,
                              // borderTopColor: '#ddd',
                              paddingTop: 10,
                            }}>
                            <Block>
                              <Button
                                style={{
                                  paddingLeft: 5,
                                  paddingRight: 5,
                                  marginRight: 2,
                                  padding: 0,
                                  height: 40,
                                }}
                                success
                                // disabled={
                                //   !(
                                //     item.PF06_ONLINE_TYPE === '3' ||
                                //     item.PF06_ONLINE_TYPE === '1'
                                //   )
                                // }
                                onPress={() => {
                                  navigation.navigate('Subscribe', {
                                    fund_Id: item?.ID,
                                    fund_Class_Id: item?.CLASS_ID,
                                    funds: transactionData,
                                  });
                                }}>
                                <Text bold primary color={'#fff'}>
                                  {t('subscribe')}
                                </Text>
                              </Button>
                            </Block>
                            <Block marginHorizontal={sizes.xs}>
                              <Button
                                // disabled={
                                //   !(
                                //     item.PF06_ONLINE_TYPE === '3' ||
                                //     item.PF06_ONLINE_TYPE === '2'
                                //   )
                                // }
                                style={{
                                  paddingLeft: 5,
                                  paddingRight: 5,
                                  marginRight: 2,
                                  padding: 0,
                                  height: 40,
                                }}
                                danger
                                onPress={() => {
                                  navigation.navigate('redeem', {
                                    fund_Id: item.ID,
                                    fund_Class_Id: item.CLASS_ID,
                                    funds: transactionData,
                                  });
                                }}>
                                <Text bold primary color={'#fff'}>
                                  {t('redeem')}
                                </Text>
                              </Button>
                            </Block>
                            <Block>
                              <Button
                                style={{
                                  backgroundColor: '#d6dfe6',
                                  paddingLeft: 5,
                                  paddingRight: 5,
                                  marginRight: 2,
                                  marginLeft: 2,
                                  padding: 0,
                                  height: 40,
                                }}
                                color={'#ddd'}
                                onPress={() => {
                                  navigation.navigate('fundDetail', {
                                    fundId: item.ID,
                                    unit_Id: item.CLASS_ID,
                                    fundName: item.NAME,
                                    fundNameAr: item.SEC_NAME,
                                    className:
                                      locale === 'ar'
                                        ? item.UNIT_CLASS
                                          ? item.UNIT_CLASS
                                          : item.UNIT_CLASS
                                        : item.UNIT_CLASS,
                                  });
                                }}>
                                <Text bold primary color={'#444'}>
                                  {t('details')}
                                </Text>
                              </Button>
                            </Block>
                          </Block>
                        </Block>
                      </Block>
                    </Animatable.View>
                  );
                })
              ) : (
                <></>
              )}
            </Block>
          </Block>
          <View style={{height: 50}}></View>
        </ScrollView>
      )}
    </>
  );
};

export default FundWatch;
