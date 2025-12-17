import React, {useState, useEffect} from 'react';
import Collapsible from 'react-native-collapsible';
import Block from './Block';
import {useData, useTheme, useTranslation} from '../hooks';
import {View, Pressable} from 'react-native';
import Text from './Text';
import {Ionicons} from '@expo/vector-icons';
import CommonDataService, {
  numberWithCommas,
} from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import * as Animatable from 'react-native-animatable';

export default function HoldingDropdown(props) {
  const {colors, sizes} = useTheme();
  const commonDataService = new CommonDataService();
  const [isCollapsed, setisCollapsed] = useState(false);
  const {t, locale} = useTranslation();
  const [fundsList, setFundsList] = useState();
  const {isDark} = useData();

  const getFundNameBySymbol = (symbol) => {
    const fund = fundsList?.find((fund) => fund.fund_symbol === symbol);
    return fund
      ? locale === 'ar'
        ? fund?.fund_name_ar
        : fund?.fund_name
      : symbol;
  };

  const Get_Fund_List = async () => {
    await commonDataService.fetchData(SERVICE_ROUTE.GET_SUBFUNDLIST).then(
      async (res) => {
        setFundsList(res.data);
      },
      (error) => {
        // console.log('error' + error);
      },
    );
  };

  return (
    <>
      <Animatable.View
        delay={props?.speed}
        duration={500}
        animation={'fadeInRight'}>
        <Pressable onPress={() => setisCollapsed((prevState) => !prevState)}>
          <Block card marginVertical={sizes.xs}>
            <View
              style={{
                flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                width: '100%',
              }}>
              <View
                style={{
                  width: '100%',
                  alignItems: locale === 'ar' ? 'flex-end' : 'flex-start',
                  marginLeft: sizes.xs,
                }}>
                <Block>
                  <Block row align="center">
                    <Text color={colors.text} bold marginLeft={sizes.xs}>
                      {locale === 'ar'
                        ? props?.data?.FUND_NAME_AR +
                          ' - ' +
                          (props?.data?.FU28_DESCRIPTION
                            ? props?.data?.FU28_DESCRIPTION
                            : '')
                        : props?.data?.FUND_NAME +
                          ' - ' +
                          (props?.data?.FU28_DESCRIPTION
                            ? props?.data?.FU28_DESCRIPTION
                            : '')}
                    </Text>
                  </Block>
                </Block>
              </View>
            </View>

            {isCollapsed ? (
              <View style={{overflow: 'hidden'}}>
                <Animatable.View
                  duration={600}
                  style={{overflow: 'hidden'}}
                  animation={'fadeInDown'}>
                  <Block
                    color={colors.card}
                    marginVertical={sizes.xs}
                    key={props?.key}
                    style={{borderRadius: 10, overflow: 'hidden'}}>
                    <Block
                      style={{
                        flexDirection: locale === 'ar' ? 'row-reverse' : 'row',
                      }}
                      marginTop={sizes.xs}
                      padding={sizes.s}>
                      <View style={{width: '50%'}}>
                        <Block align="center">
                          <Text color={colors.text} bold>
                            {t('units')}
                          </Text>
                          <Text>{numberWithCommas(props?.data?.UNITS, 4)}</Text>
                        </Block>
                        <Block align="center" marginVertical={sizes.xs}>
                          <Text color={colors.text} bold>
                            {t('investment')}
                          </Text>
                          <Text>
                            {numberWithCommas(props?.data?.INVENSTMENT, 4)}
                          </Text>
                        </Block>
                      </View>

                      <View
                        style={{
                          width: '50%',
                        }}>
                        <Block align="center">
                          <Text color={colors.text} bold>
                            {t('investment_Per')}
                          </Text>
                          <Text>
                            {numberWithCommas(
                              parseFloat(props?.data?.INVEST_PERCENT)
                                ?.toFixed(2)
                                ?.toString(),
                              2,
                            )}{' '}
                            %
                          </Text>
                        </Block>

                        <Block align="center">
                          <Text color={colors.text} bold>
                            {t('current_unit_price')}
                          </Text>
                          <Text align="left">
                            {numberWithCommas(props?.data?.CURRENT_NAV, 2)}
                          </Text>
                        </Block>
                      </View>
                    </Block>
                  </Block>
                </Animatable.View>
              </View>
            ) : (
              <></>
            )}

            <Block align="center">
              {/* <Icon
                as={Ionicons}
                name={
                  isCollapsed ? 'chevron-up-outline' : 'chevron-down-outline'
                }
                size="4"
                color={isDark ? colors.white : colors.black}
              /> */}

              <Ionicons
                name={
                  isCollapsed ? 'chevron-up-outline' : 'chevron-down-outline'
                }
                size={20}
                color={isDark ? colors.white : colors.black}
              />
            </Block>
          </Block>
        </Pressable>
      </Animatable.View>
    </>
  );
}
