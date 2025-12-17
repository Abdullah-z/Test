/* eslint-disable prettier/prettier */
import {
  View,
  ScrollView,
  ImageBackground,
  Dimensions,
  FlatList,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {useData, useTheme, useTranslation} from '../hooks';
import {Block, Text} from '../components';
import {VictoryLabel, VictoryPie} from 'victory-native';
import Animated, {FadeIn} from 'react-native-reanimated';
import {Ionicons} from '@expo/vector-icons';

import CommonDataService, {
  numberWithCommas,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from '../components/Loading';
import Header from '../components/Header';
import {RefreshControl} from 'react-native';
import HoldingDropdown from '../components/HoldingDropdown';

import {PieChart} from 'react-native-gifted-charts';
import {TouchableOpacity} from 'react-native';
import SaudiSymbol from '../components/SaudiSymbol';

export default function Holdings2() {
  const commonDataService = new CommonDataService();
  const {t, locale} = useTranslation();
  const {colors, sizes} = useTheme();
  const {animationSpeed, userNIN, isDark, holding, balanceData} = useData();
  const [selectedSliceIndex, setSelectedSliceIndex] = useState(null);

  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(false);
  //   const {watchListAll, RFQ_WatchList} = FeedState();
  const [arrayWatchlist, setArrayWatchlist] = useState([]);
  const [totalHoldings, setTotalHoldings] = useState(0);

  const [totalMktVal, setTotalMktVal] = useState(0);
  const [fundsList, setFundsList] = useState();
  const [refreshing, setRefreshing] = useState(false);
  const [chartData, setchartData] = useState([]);

  const defaultColorScale = [
    '#4f81bd',
    '#4CAF50',
    '#9bbb59',
    '#8064a2',
    '#4bacc6',
    '#f79646',
    '#92a9cf',
    '#b6d7a8',
    '#ffd966',
    '#c9daf8',
  ];

  // Empty data array
  const emptyArray = [
    {x: 'No Data', y: 1}, // Placeholder data
  ];

  const Get_Holding = async () => {
    //console.log('Called');

    // await commonDataService
    //   .fetchData(`${SERVICE_ROUTE.GETHOLDING}${userNIN.toString()}`)
    //   .then(
    //     async (res) => {
    //       console.log('Holding Data', res.data);
    //       setHoldings(res.data);
    const array = holding
      ? holding
          ?.map((item, index, focus) => ({
            text:
              locale != 'en'
                ? `${
                    JSON.stringify(item?.FUND_NAME_AR) +
                    ' - ' +
                    (item?.FU28_DESCRIPTION ? item?.FU28_DESCRIPTION : '')
                  }`
                : item?.FUND_NAME +
                  ' - ' +
                  (item?.FU28_DESCRIPTION ? item?.FU28_DESCRIPTION : ''),
            value: parseFloat(item?.INVENSTMENT),
            color: defaultColorScale[index % defaultColorScale.length],
            focused: false,
          }))
          ?.filter((dataPoint) => dataPoint?.y !== 0)
      : [];

    setchartData(array);
  };

  const Get_Fund_List = async () => {
    await commonDataService.fetchData(SERVICE_ROUTE.GET_SUBFUNDLIST).then(
      async (res) => {
        setFundsList(res?.data);
        Get_Holding();
      },
      (error) => {
        setLoading(false);
        console.log('error' + error);
      },
    );
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    Get_Holding();
    // Get_Fund_List();
  }, []);

  useEffect(() => {
    Get_Holding();
  }, []);

  return loading ? (
    <Loading />
  ) : (
    <ImageBackground
      resizeMode="cover"
      style={{
        height: '100%',
      }}>
      {/* <Header name={t('sideMenuHoldings')} /> */}
      <View>
        <ScrollView scrollEnabled={false} onResponderMove={() => {}}>
          {holding?.length > 0 ? (
            <Block color={colors.card} margin={sizes.sm}>
              <Block>
                <Block style={{}}>
                  <Animated.View
                    style={{
                      alignItems: 'center',
                      width: '100%',
                    }}
                    entering={FadeIn.duration(animationSpeed)}>
                    {holding?.length > 0 ? (
                      <PieChart
                        paddingVertical={sizes.sm}
                        paddingHorizontal={sizes.sm}
                        data={
                          chartData.length > 0
                            ? chartData
                            : [
                                {
                                  value: 1,
                                  color: '#d3d3d3',
                                  text: t('noHoldings'),
                                },
                              ]
                        }
                        donut
                        focusOnPress
                        onPress={(item, index) => {
                          const updatedData = chartData?.map((item, idx) => ({
                            ...item,
                            focused: idx === index,
                          }));
                          setchartData(updatedData);
                        }}
                        radius={85} // Outer radius
                        innerRadius={70} // Inner radius (bigger difference = thinner donut)
                        labelsPosition="outward"
                        innerCircleColor={isDark ? colors.card : colors.white}
                        centerLabelComponent={(a) => {
                          console.log('Center Label', a);
                          return balanceData != 0 ? (
                            <Text bold p center>
                              {numberWithCommas(balanceData, 2)}
                            </Text>
                          ) : (
                            <Text center>{t('noHoldings')}</Text>
                          );
                        }}
                      />
                    ) : (
                      <></>
                    )}
                  </Animated.View>
                  <Block
                    style={{
                      flexDirection: locale === 'ar' ? 'row-reverse' : 'row',

                      marginHorizontal: sizes.sm,
                      marginTop: sizes.sm,
                      marginBottom: sizes.xs,
                      alignItems: 'center',
                    }}>
                    {/* <Icon
                      as={<Ionicons name={'information-circle-outline'} />}
                      size="sm"
                      color={'#c0c0c0'}
                      style={{position: 'relative', top: 1}}
                    /> */}

                    <Ionicons
                      name={'information-circle-outline'}
                      size={14}
                      color={'#c0c0c0'}
                      style={{position: 'relative', top: 1}}
                    />
                    <Text size={9} bold color={'#c0c0c0'}>
                      {t('expand_label_holding')}
                    </Text>
                  </Block>
                  <FlatList
                    style={{marginHorizontal: sizes.xs, marginBottom: 10}}
                    data={chartData}
                    renderItem={(c) => {
                      return (
                        <Animated.View
                          style={{
                            alignItems: 'center',
                            width: '100%',
                          }}
                          entering={FadeIn.duration(animationSpeed).delay(600)}>
                          <TouchableOpacity
                            onPress={() => {
                              setSelectedSliceIndex(c.index);
                              const updatedData = chartData.map(
                                (item, idx) => ({
                                  ...item,
                                  focused: idx === c.index,
                                }),
                              );
                              setchartData(updatedData);
                            }}>
                            <View
                              style={{
                                width: '100%',
                                flexDirection:
                                  locale === 'ar' ? 'row-reverse' : 'row',
                                marginTop: 6,
                              }}>
                              <View style={{width: '10%'}}>
                                <View
                                  style={{
                                    marginTop: sizes.xs,
                                    width: 12,
                                    height: 12,
                                    backgroundColor: c?.item?.color,
                                    marginHorizontal: 10,
                                    borderRadius: 10,
                                  }}
                                />
                              </View>
                              <View
                                style={{
                                  flexDirection:
                                    locale === 'ar' ? 'row-reverse' : 'row',
                                }}>
                                <View style={{width: '48%'}}>
                                  <Text
                                    marginHorizontal={sizes.xs}
                                    size={9}
                                    style={{color: colors.text, fontSize: 10}}
                                    bold={c?.item?.focused}>
                                    {c?.item?.text}
                                  </Text>
                                </View>

                                <View style={{width: '12%'}}>
                                  <Text
                                    style={{color: colors.text, fontSize: 9}}
                                    bold={c?.item?.focused}>
                                    {(
                                      (c?.item?.value / balanceData) *
                                      100
                                    ).toFixed(1)}
                                    %
                                  </Text>
                                </View>

                                <View style={{width: '30%'}}>
                                  <Text
                                    style={{
                                      marginLeft:
                                        locale === 'ar' ? 0 : sizes.sm,
                                      marginRight:
                                        locale != 'ar' ? 0 : sizes.sm,
                                      color: colors.text,
                                      fontSize: 9,
                                    }}
                                    bold={c?.item?.focused}>
                                    {numberWithCommas(c?.item?.value, 2)}{' '}
                                    {/* <SaudiSymbol size={10} /> */}
                                    <Text
                                      semibold
                                      size={10}
                                      color={colors.text}>
                                      {t('SAR')}
                                    </Text>
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </TouchableOpacity>
                        </Animated.View>
                      );
                    }}
                    keyExtractor={(item) => item.id}
                  />
                </Block>
              </Block>
            </Block>
          ) : (
            // for no holdings
            <>
              <VictoryPie
                data={emptyArray}
                colorScale={['#a9a9a9']}
                height={300}
                innerRadius={85} // Optional: Gives a donut effect
                style={{labels: {display: 'none'}}} // Hide labels
              />
              <View
                style={{
                  position: 'absolute',
                  top: '46%',
                  width: '100%',
                }}>
                {<Text center>{t('noHoldings')}</Text>}
              </View>
            </>
          )}
        </ScrollView>
      </View>

      <ScrollView>
        {/* refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }> */}
        <Block
          marginHorizontal={sizes.sm}
          marginBottom={sizes.s}
          marginTop={sizes.xs}>
          {loading ? (
            <Loading />
          ) : (
            holding?.map((item, index) => {
              // const mktVal = calculateMktVal(item);
              return (
                <HoldingDropdown
                  // mktVal={}
                  data={item}
                  speed={index === 0 ? 200 : index * 300}
                  key={index}
                />
              );
            })
          )}
        </Block>
      </ScrollView>
    </ImageBackground>
  );
}
