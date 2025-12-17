import {Platform, RefreshControl, TextInput, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Block, Button, Input, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';
import {ScrollView} from 'react-native-gesture-handler';

import * as Animatable from 'react-native-animatable';
import CommonDataService, {
  numberWithCommas,
} from '../services/common-data-service';
import Loading from '../components/Loading';
import {useNavigation} from '@react-navigation/native';
import DisableScreenshot from '../components/DisableScreenshot';
import {Line, VictoryAxis, VictoryChart, VictoryLine} from 'victory-native';
import SessionExpiry from './SessionExpiry';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const FundDetail = ({route}) => {
  const navigation = useNavigation();
  const {locale} = useTranslation();
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const {isDark} = useData();
  const {colors, sizes} = useTheme();
  const [loading, setloading] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [holdingDetail, setHoldingDetail] = useState();
  const [fundInfo, setFundInfo] = useState();
  // console.log(fundInfo);
  const getFundDetail = (fundId) => {
    setloading(true);

    commonDataService
      .postRequest(
        'Fund_Watch',
        'get_fund_info',
        JSON.stringify([fundId, route?.params?.unit_Id]),
      )
      .then(
        (res) => {
          setloading(false);
          if (
            res &&
            res.data &&
            res.data.fund_holding &&
            res.data.fund_holding.length > 0
          ) {
            setHoldingDetail(res.data.fund_holding[0]);
          }

          if (
            res &&
            res.data &&
            res.data.fund_info &&
            res.data.fund_info.length > 0
          ) {
            setFundInfo(res.data.fund_info[0]);
            setChartData(res.data.fund_chart?.data);
          }

          // if (res && res.fund_chart && res.fund_chart.data) {
          //   this.chartData = res.fund_chart.data;
          //   if(this.isMobile){
          //     this.historicalEChart(this.chartData);
          //     this.ref.detectChanges();
          //   }
          // }
        },
        (err) => {
          setloading(false);
        },
      );
  };

  const transformedData = chartData.map((item) => ({
    x: new Date(parseInt(item.NAV_DATE) * 1000),
    y: parseFloat(item.NAV_RATE),
  }));

  const tickValues =
    transformedData.length >= 1
      ? [
          transformedData[0].x,
          transformedData[Math.floor(transformedData.length / 2)].x,
          transformedData[transformedData.length - 1].x,
        ]
      : [];

  useEffect(() => {
    getFundDetail(route.params.fundId);
  }, []);

  const insets = useSafeAreaInsets();

  return loading ? (
    <Loading />
  ) : (
    <>
      <DisableScreenshot />
      <SessionExpiry />
      <ScrollView>
        <Block
          style={{marginHorizontal: sizes.sm, paddingBottom: insets.bottom}}
          color={colors.background}>
          <Block marginVertical={sizes.sm} marginHorizontal={sizes.sm}>
            <Text
              center
              h5
              bold
              color={isDark ? colors.white : colors.heading}
              marginBottom={sizes.sm}>
              {locale === 'ar'
                ? route?.params?.fundNameAr
                : route?.params?.fundName}{' '}
              {' - '}
              {route?.params?.className}
            </Text>
            <View
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                borderBottomWidth: 1,
                borderBottomColor: '#ddd',
              }}></View>
          </Block>

          <Block marginVertical={sizes.sm}>
            <Text h5 bold color={isDark ? colors.white : colors.primary}>
              {t('performanceChart')}
            </Text>
          </Block>

          <Block card>
            <VictoryChart scale={{x: 'time'}}>
              <VictoryAxis
                dependentAxis
                style={{
                  tickLabels: {
                    fontSize: 10,
                    fill: isDark ? colors.white : colors.black,
                  },
                  axis: {stroke: isDark ? colors.white : colors.black},
                }}
              />
              <VictoryAxis
                tickValues={tickValues}
                tickFormat={(t) => ''}
                style={{
                  tickLabels: {fontSize: 10},
                  axis: {stroke: isDark ? colors.white : colors.black},
                }}
              />
              <VictoryLine
                data={transformedData}
                style={{
                  data: {
                    stroke: isDark ? colors.white : colors.primary,
                    strokeWidth: 3,
                  },
                }}
                animate={{
                  duration: 850,
                  easing: 'linear',
                }}
              />
            </VictoryChart>
            <Block
              row
              style={{
                justifyContent: 'space-between',
                marginHorizontal: sizes.md,
              }}>
              {transformedData[0]?.x ? (
                <Text size={11}>
                  {new Date(transformedData[0]?.x)?.toLocaleDateString(locale, {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                </Text>
              ) : (
                <></>
              )}
              {transformedData[Math.floor(transformedData?.length / 2)]?.x ? (
                <Text size={11}>
                  {new Date(
                    transformedData[Math.floor(transformedData?.length / 2)]?.x,
                  ).toLocaleDateString(locale, {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                </Text>
              ) : (
                <></>
              )}
              {transformedData[transformedData?.length - 1]?.x ? (
                <Text size={11}>
                  {new Date(
                    transformedData[transformedData?.length - 1]?.x,
                  ).toLocaleDateString(locale, {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                </Text>
              ) : (
                <></>
              )}
            </Block>
          </Block>

          <Block marginVertical={sizes.sm}>
            <Text h5 bold color={isDark ? colors.white : colors.primary}>
              {t('detail')}
            </Text>
          </Block>

          <Animatable.View duration={300} delay={300} animation={'fadeInRight'}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
              }}>
              <Block>
                <Text bold>{t('current_unit_price')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {fundInfo ? numberWithCommas(fundInfo.LAST_NAV, 4) : ''}
                </Text>
              </Block>
              <Block>
                <Text bold align={locale === 'ar' ? 'left' : 'right'}>
                  {t('inception_date')}
                </Text>
                <Text
                  bold
                  color={isDark ? colors.white : colors.primary}
                  align={locale === 'ar' ? 'left' : 'right'}>
                  {fundInfo ? fundInfo.FU01_START_DATE : ''}
                </Text>
              </Block>
            </Block>
          </Animatable.View>

          <Animatable.View duration={400} delay={300} animation={'fadeInRight'}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                marginTop: 10,
              }}>
              <Block>
                <Text bold>{t('type')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {locale === 'ar' ? fundInfo?.TYPEAR : fundInfo?.TYPE}
                </Text>
              </Block>
              <Block>
                <Text bold align={locale === 'ar' ? 'left' : 'right'}>
                  {t('currency')}
                </Text>
                <Text
                  bold
                  color={isDark ? colors.white : colors.primary}
                  align={locale === 'ar' ? 'left' : 'right'}>
                  {fundInfo
                    ? locale === 'ar'
                      ? fundInfo.CURRENCY_SEC
                      : fundInfo.PF06_CURRENCY
                    : ''}
                </Text>
              </Block>
            </Block>
          </Animatable.View>

          <Animatable.View duration={500} delay={300} animation={'fadeInRight'}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                marginTop: 10,
              }}>
              <Block>
                <Text bold>{t('benchmark')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {fundInfo && fundInfo.PF07_DESCRIPTION
                    ? locale === 'ar'
                      ? fundInfo.PF07_DESCRIPTION_SEC
                      : fundInfo.PF07_DESCRIPTION
                    : '-'}
                </Text>
              </Block>
              <Block>
                <Text bold align={locale === 'ar' ? 'left' : 'right'}>
                  {t('risk')}
                </Text>
                <Text
                  bold
                  color={isDark ? colors.white : colors.primary}
                  align={locale === 'ar' ? 'left' : 'right'}>
                  {fundInfo ? t(fundInfo.PF132_RISK) : ''}
                </Text>
              </Block>
            </Block>
          </Animatable.View>

          <Animatable.View duration={600} delay={300} animation={'fadeInRight'}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                marginTop: 10,
              }}>
              <Block>
                <Text bold>{t('last_nav_date')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {fundInfo && fundInfo.LAST_NAV_DATE
                    ? fundInfo.LAST_NAV_DATE
                    : '-'}
                </Text>
              </Block>
              <Block>
                <Text bold align={locale === 'ar' ? 'left' : 'right'}>
                  {t('management_fee')}
                </Text>
                <Text
                  bold
                  color={isDark ? colors.white : colors.primary}
                  align={locale === 'ar' ? 'left' : 'right'}>
                  {fundInfo
                    ? numberWithCommas(fundInfo.V_MGMT_FEE, 4) + '%'
                    : ''}
                </Text>
              </Block>
            </Block>
          </Animatable.View>

          <Animatable.View duration={700} delay={300} animation={'fadeInRight'}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                marginTop: 10,
              }}>
              <Block>
                <Text bold>{t('subscription_fee')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {fundInfo && fundInfo.V_SUB_FEE
                    ? numberWithCommas(fundInfo.V_SUB_FEE, 4) + '%'
                    : '-'}
                </Text>
              </Block>
              <Block>
                <Text bold align={locale === 'ar' ? 'left' : 'right'}>
                  {t('redemption_fee')}
                </Text>
                <Text
                  bold
                  color={isDark ? colors.white : colors.primary}
                  align={locale === 'ar' ? 'left' : 'right'}>
                  {fundInfo
                    ? numberWithCommas(fundInfo.V_RED_FEE, 4) + '%'
                    : ''}
                </Text>
              </Block>
            </Block>
          </Animatable.View>

          <Animatable.View duration={800} delay={300} animation={'fadeInRight'}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                marginTop: 10,
              }}>
              <Block>
                <Text bold>{t('min_balance')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {fundInfo && fundInfo.PF06_MIN_BALANCE_VALUE
                    ? numberWithCommas(fundInfo.PF06_MIN_BALANCE_VALUE, 2)
                    : '-'}
                </Text>
              </Block>
              <Block>
                <Text bold align={locale === 'ar' ? 'left' : 'right'}>
                  {t('min_subscription')}
                </Text>
                <Text
                  bold
                  color={isDark ? colors.white : colors.primary}
                  align={locale === 'ar' ? 'left' : 'right'}>
                  {fundInfo
                    ? numberWithCommas(fundInfo.PF06_INITIAL_SUB_VALUE, 2)
                    : ''}
                </Text>
              </Block>
            </Block>
          </Animatable.View>

          <Animatable.View
            duration={900}
            delay={300}
            animation={'fadeInRight'}
            style={{marginBottom: sizes.sm}}>
            <Block
              card
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                marginTop: 10,
              }}>
              <Block>
                <Text bold>{t('subsequent_sub')}</Text>
                <Text bold color={isDark ? colors.white : colors.primary}>
                  {fundInfo && fundInfo.PF06_MIN_SUB_VALUE
                    ? numberWithCommas(fundInfo.PF06_MIN_SUB_VALUE, 2)
                    : '-'}
                </Text>
              </Block>
              <Block></Block>
            </Block>
          </Animatable.View>
        </Block>
      </ScrollView>
    </>
  );
};

export default FundDetail;
