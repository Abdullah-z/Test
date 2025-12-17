import React, {useCallback, useEffect, useState} from 'react';
import {useData, useTheme, useTranslation} from '../hooks/';
import {Block, Button, Image, Text} from '../components/';
import VideoPlayer from './VideoPlayer';
import {ScrollView} from 'react-native-gesture-handler';
import TabDetail from '../components/TabDetail';
import TabDocuments from '../components/TabDocuments';
import TabInvestNow from '../components/TabInvestNow';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import {Platform, RefreshControl, StatusBar, View} from 'react-native';

import Loading from '../components/Loading';

const OpportunityDetails = ({route, navigation}) => {
  const commonDataService = new CommonDataService();
  const {t} = useTranslation();
  const {id, campaignId, allowed} = route.params;
  const {colors, fonts, sizes} = useTheme();
  const [tab, setTab] = useState(0);
  const [loading, setloading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    fetchDetails();
    setRefreshing(false);
  }, []);

  const url = SERVICE_ROUTE.OPPORTUNITY_DETAIL + campaignId;
  let link = null;

  const [opportunityDetails, setOpportunityDetails] = useState(null);

  const fetchDetails = () => {
    setloading(true);
    commonDataService.fetchData(url).then((res) => {
      const oppDetail = JSON.parse(res.data.Content);
      setOpportunityDetails(oppDetail.Detail);
      setloading(false);
    });
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  let yurl = opportunityDetails?.VideoUrl;

  function YouTubeGetID(url) {
    url = url?.split(/(vi\/|v=|\/v\/|youtu\.be\/|\/embed\/)/);
    return url[2] !== undefined ? url[2].split(/[^0-9a-z_\-]/i)[0] : url[0];
  }

  link = yurl ? YouTubeGetID(yurl) : '';

  return loading ? (
    <Loading />
  ) : (
    <>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <Block margin={sizes.sm} color={colors.background}>
          <VideoPlayer link={link} />
        </Block>
        <Block color={colors.background}>
          <View style={{alignItems: 'center'}}>
            <Button
              primary
              radius={100}
              width={'30%'}
              onPress={() => setTab(2)}>
              <Text white bold>
                {t('InvestNow')}
              </Text>
            </Button>
          </View>
          <Block row align="center" justify="center" color={colors.background}>
            <Button onPress={() => setTab(0)}>
              <Block row align="center">
                <Text
                  color={colors.heading}
                  style={
                    tab === 0
                      ? {textDecorationLine: 'underline'}
                      : {textDecorationLine: 'none'}
                  }
                  font={fonts?.[tab === 0 ? 'medium' : 'normal']}>
                  {t('Detail')}
                </Text>
              </Block>
            </Button>

            <Block
              gray
              flex={0}
              width={1}
              marginHorizontal={sizes.sm}
              height={sizes.socialIconSize}
            />
            <Button onPress={() => setTab(1)}>
              <Block row align="center">
                <Text
                  p
                  color={colors.heading}
                  style={
                    tab === 1
                      ? {textDecorationLine: 'underline'}
                      : {textDecorationLine: 'none'}
                  }
                  font={fonts?.[tab === 1 ? 'medium' : 'normal']}>
                  {t('Documents')}
                </Text>
              </Block>
            </Button>

            {/* <Block
              gray
              flex={0}
              width={1}
              marginHorizontal={sizes.sm}
              height={sizes.socialIconSize}
            />
            <Button onPress={() => setTab(2)}>
              <Block row align="center">
                <Text
                  p
                  color={colors.heading}
                  style={
                    tab === 2
                      ? {textDecorationLine: 'underline'}
                      : {textDecorationLine: 'none'}
                  }
                  font={fonts?.[tab === 2 ? 'medium' : 'normal']}>
                  {t('InvestNow')}
                </Text>
              </Block>
            </Button> */}
          </Block>

          <Block>
            {tab === 1 ? (
              <TabDocuments
                aboutCompanyURL={opportunityDetails?.AboutCompanyURL}
                teamURL={opportunityDetails?.TeamURL}
                financialRatioURL={opportunityDetails?.FinancialRatioURL}
                riskURL={opportunityDetails?.RiskURL}
                prospectusURL={opportunityDetails?.ProspectusURL}
                aboutCompanyURLAr={opportunityDetails?.AboutCompanyURLAr}
                teamURLAr={opportunityDetails?.TeamURLAr}
                financialRatioURLAr={opportunityDetails?.FinancialRatioURLAr}
                riskURLAr={opportunityDetails?.RiskURLAr}
                prospectusURLAr={opportunityDetails?.ProspectusURLAr}
              />
            ) : tab === 2 ? (
              <TabInvestNow
                sharePrice={opportunityDetails?.SharePrice}
                id={id}
                campaignId={campaignId}
                allowed={allowed}
                sharesmin={opportunityDetails?.MinSharesSubscription}
                sharesmax={opportunityDetails?.MaxSharesSubscriptionRetail}
              />
            ) : (
              <TabDetail
                name={opportunityDetails?.Name}
                nameArabic={opportunityDetails?.NameArabic}
                description={opportunityDetails?.Description}
                descriptionArabic={opportunityDetails?.DescriptionArabic}
                header={opportunityDetails?.HeaderUrl}
                logo={opportunityDetails?.LogoUrl}
                category={opportunityDetails?.Category}
                categoryArabic={opportunityDetails?.CategoryArabic}
                sharePrice={opportunityDetails?.SharePrice}
                valuation={opportunityDetails?.ValuationPrice}
                investors={opportunityDetails?.InvestorCount}
                raisedAmount={opportunityDetails?.FundAcquired}
                targetAmount={opportunityDetails?.InvestmentRequired}
                remainingDays={opportunityDetails?.DaysRemaining}
                subavg={opportunityDetails?.AvgSubscrition}
                submin={opportunityDetails?.MinSubscrition}
                submax={opportunityDetails?.MaxSubscrition}
                sharesmin={opportunityDetails?.MinSharesSubscription}
                sharesmax={opportunityDetails?.MaxSharesSubscriptionRetail}
                endDate={opportunityDetails?.EndDate}
                startDate={opportunityDetails?.StartDate}
                id={id}
                campaignId={campaignId}
                remainingHours={opportunityDetails?.hoursRemaining}
                remainingMinutes={opportunityDetails?.minutesRemaining}
                allowed={allowed}
              />
            )}
          </Block>
        </Block>
      </ScrollView>
    </>
  );
};

export default OpportunityDetails;
