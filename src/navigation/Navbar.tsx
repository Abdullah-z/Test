import {View, Text, Platform, Pressable} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {useData, useScreenOptions, useTheme, useTranslation} from '../hooks';
import {Home} from '../screens';
import {SafeAreaView} from 'react-native';
import {StatusBar} from 'react-native';
import {Block, Button, Image} from '../components';
import {useNavigation} from '@react-navigation/native';
import Redeem from '../screens/Redeem';
import Subscribe from '../screens/Subscribe';
import Withdraw from '../screens/Withdraw';
import Header from '../components/Header';
import HeaderMain from '../components/HeaderMain';
import TransactionHistory from '../screens/TransactionHistory';
import FundWatch from '../screens/FundWatch';

const BottomTab = createBottomTabNavigator();

export default function NavBar() {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {isDark} = useData();
  const screenOptions = useScreenOptions();
  const {assets, icons, colors, fonts, gradients, sizes} = useTheme();
  function Orders() {
    return (
      <View style={styles.container}>
        <Text>Orders</Text>
      </View>
    );
  }

  function MyWatch() {
    return (
      <View style={styles.container}>
        <Text>My Watch</Text>
      </View>
    );
  }

  function Favourites() {
    return (
      <View style={styles.container}>
        <Text>Favourites</Text>
      </View>
    );
  }

  return (
    <BottomTab.Navigator
      initialRouteName="Dashboard"
      screenOptions={screenOptions.stack}>
      <BottomTab.Screen
        name="Dashboard"
        component={Home}
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          title: t('my-portfolio'),
          tabBarStyle: {backgroundColor: colors.primary},
          tabBarLabelStyle: {
            color: isDark ? colors.white : colors.white,
            paddingBottom: Platform.OS === 'android' ? sizes.s : 0,
          },
          tabBarIcon: ({focused}) => (
            <Image
              source={require('./../assets/icons/portfolio-white.png')}
              width={18}
              height={18}
              radius={0}
              marginHorizontal={4}
              style={{alignSelf: 'center', opacity: focused ? 0.5 : 1}}
            />
          ),
        }}
      />
      <BottomTab.Screen
        name="Transaction History"
        component={TransactionHistory}
        // options={{
        //   headerShown: false,
        //   headerLeft: () => (
        //     <Pressable onPress={() => navigation.goBack()}>
        //       <Block
        //         style={{
        //           flexDirection: 'row',
        //           alignItems: 'center',
        //         }}>
        //         <Icon
        //           as={<Ionicons name={'chevron-back-outline'} />}
        //           color={colors.white}
        //           size="xl"
        //         />
        //       </Block>
        //     </Pressable>
        //   ),
        //   headerRight: () => null,

        //   title: t('withdraw_title'),

        //   tabBarStyle: {backgroundColor: colors.primary},

        //   tabBarLabelStyle: {
        //     color: isDark ? colors.white : colors.white,
        //     paddingBottom: Platform.OS === 'android' ? sizes.s : 0,
        //   },
        //   tabBarIcon: ({focused}) => (
        //     <Image
        //       source={icons.redIcon}
        //       width={18}
        //       height={18}
        //       radius={0}
        //       marginHorizontal={4}
        //       style={{alignSelf: 'center', opacity: focused ? 0.5 : 1}}
        //     />
        //   ),
        // }}
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          title: t('withdraw_title'),
          tabBarStyle: {backgroundColor: colors.primary},
          tabBarLabelStyle: {
            color: isDark ? colors.white : colors.white,
            paddingBottom: Platform.OS === 'android' ? sizes.s : 0,
          },
          tabBarIcon: ({focused}) => (
            <Image
              source={icons.redIcon}
              width={18}
              height={18}
              radius={0}
              marginHorizontal={4}
              style={{alignSelf: 'center', opacity: focused ? 0.5 : 1}}
            />
          ),
        }}
      />
      <BottomTab.Screen
        name="fund-watch_"
        component={FundWatch}
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          title: t('fund-watch'),
          tabBarStyle: {backgroundColor: colors.primary},
          tabBarLabelStyle: {
            color: isDark ? colors.white : colors.white,
            paddingBottom: Platform.OS === 'android' ? sizes.s : 0,
          },
          tabBarIcon: ({focused}) => (
            <Ionicons
              name={'trending-up'}
              width={18}
              height={18}
              size={20}
              radius={0}
              marginHorizontal={4}
              color={colors.white}
              style={{alignSelf: 'center', opacity: focused ? 0.5 : 1}}
            />
          ),
        }}
        // options={{
        //   headerShown: true,
        //   headerLeft: () => (
        //     <Pressable onPress={() => navigation.navigate('Dashboard')}>
        //       <Block
        //         style={{
        //           flexDirection: 'row',
        //           alignItems: 'center',
        //         }}>
        //         <Icon
        //           as={<Ionicons name={'chevron-back-outline'} />}
        //           color={colors.white}
        //           size="xl"
        //         />
        //         <Text style={{color: colors.white}}>{t('Back')}</Text>
        //       </Block>
        //     </Pressable>
        //   ),
        //   headerRight: () => null,

        //   title: t('fund-watch'),

        //   tabBarStyle: {backgroundColor: colors.primary},

        //   tabBarLabelStyle: {
        //     color: isDark ? colors.white : colors.white,
        //     paddingBottom: Platform.OS === 'android' ? sizes.s : 0,
        //   },
        //   tabBarIcon: ({focused}) => (
        //     <Ionicons
        //       name={'trending-up'}
        //       width={18}
        //       height={18}
        //       size={20}
        //       radius={0}
        //       marginHorizontal={4}
        //       color={colors.white}
        //       style={{alignSelf: 'center', opacity: focused ? 0.5 : 1}}
        //     />
        //   ),
        // }}
      />

      {/* <BottomTab.Screen
        name="Withdraw"
        component={Withdraw}
        options={{
          
          header: () => <Header />,

          headerTitleAlign: 'center',
          title: t('withdraw_'),
          tabBarStyle: {backgroundColor: colors.primary},
          tabBarLabelStyle: {
            color: isDark ? colors.white : colors.white,
            paddingBottom: Platform.OS === 'android' ? sizes.s : 0,
          },
          tabBarIcon: ({focused}) => (
            <Image
              source={icons.withdrawIcon}
              width={18}
              height={18}
              radius={0}
              marginHorizontal={4}
              style={{alignSelf: 'center',opacity: focused ? 0.5 : 1}}
            />
          ),
        }}
      /> */}
    </BottomTab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
