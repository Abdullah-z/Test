import React, {useEffect, useState} from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import {Home} from '../screens';
import {useData, useScreenOptions, useTheme, useTranslation} from '../hooks';
import Signin from '../screens/Signin';
import {Ionicons} from '@expo/vector-icons';
import SignupInvestor from '../screens/SignUpStep2';
import SignupEntrepreneur from '../screens/SignupEntrepreneur';
import VideoPlayer from '../screens/VideoPlayer';
import OpportunityDetails from '../screens/OpportunityDetails';

import TransactionHistory from '../screens/TransactionHistory';
import SignupInvestor2 from '../screens/SignupInvestor2';

import UserProfile from '../screens/UserProfile';
import ChangePassword from '../screens/ChangePassword';
import EditBank from '../screens/EditBank';
import Test2 from '../screens/Test2';
import MyInvestments from '../screens/MyInvestments';
import OTP from '../screens/OTP';
import Complaints from '../screens/Complaints';

import PaymentScreen from '../screens/PaymentScreen';
import Notifications from '../screens/Notifications';
import Messages from '../screens/Messages';
import GeneralAssembly from '../screens/GeneralAssembly';
import ConflictInterestPolicy from '../screens/ConflictInterestPolicy';
import SignUpStep1 from '../screens/SignUpStep1';
import Step1OTP from '../screens/Step1OTP';
import SignUpStep2 from '../screens/SignUpStep2';
import Step2OTP from '../screens/Step2OTP';
import PDFView from '../screens/PDFView';
import HelpSupport from '../screens/HelpSupport';
import AccountCreated from '../screens/AccountCreated';
import ForgetPassword from '../screens/ForgetPassword';
import ChangePassword2 from '../screens/ChangePassword2';
import CreatePin from '../screens/CreatePin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PinLogin from '../screens/PinLogin';
import CreateExistingUserPin from '../screens/CreateExistingUserPin';
import ChangePin from '../screens/ChangePin';
import Fingerprint from '../screens/Fingerprint';

import Header from '../components/Header';
import AGMDetail from '../screens/AGMDetail';
import FundWatch from '../screens/FundWatch';
import CashManagement from '../screens/CashManagement';
import Withdraw from '../screens/Withdraw';
import Subscribe from '../screens/Subscribe';
import Redeem from '../screens/Redeem';
import FundDetail from '../screens/FundDetail';
import Reports from '../screens/Reports';
import TransactionHistoryReport from '../screens/TransactionHistoryReport';
import HoldingReport from '../screens/HoldingReport';
import {getUserDetail} from '../services/common-data-service';
import HeaderMain from '../components/HeaderMain';
import SetFingerprint from '../screens/SetFingerprint';
import DisableScreenshot from '../components/DisableScreenshot';

import {Pressable, Text} from 'react-native';
import PDFViewLocal from '../screens/PDFViewLocal';
import NavBar from './Navbar';
import {useNavigation} from '@react-navigation/native';
import ProfileData from '../screens/ProfileData';
import Holdings from '../screens/Holdings';
import WebBrowserView from '../screens/WebBrowserView';

const Stack = createStackNavigator();
let DBID_KEY = 'DBID_KEY';

export default () => {
  const navigation = useNavigation();
  const {colors, icons, sizes} = useTheme();
  const {t, locale, setLocale} = useTranslation();
  const screenOptions = useScreenOptions();
  const [DBID, setDBID] = useState(null);
  const [IR, setIR] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [customerName, setCustomerName] = useState('');
  console.log(loading);
  const getCustomerName = async () => {
    let user = await getUserDetail();
    return user.crm_name;
  };

  useEffect(() => {
    async function getData() {
      try {
        let ID = await AsyncStorage.getItem(DBID_KEY);

        if (ID !== null) {
          setDBID(ID);
          setIR('Pin Login');
        } else {
          setIR('Sign In');
        }
      } catch (e) {
        setIR('Sign In');
      }
    }
    async function _setCustomerName() {
      setCustomerName(await getCustomerName());
    }
    getData();
    // _setCustomerName();
  }, []);

  return IR !== null ? (
    <Stack.Navigator
      screenOptions={screenOptions.stack}
      // initialRouteName={IR as 'Sign In' | 'Pin Login'}
      initialRouteName={'Sign In'}>
      <Stack.Screen
        name="Sign In"
        component={Signin}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Sign In2"
        component={Signin}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Home"
        component={NavBar}
        options={{
          headerShown: false,
          title: t('dashboard'),
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="SignUpStep2"
        component={SignUpStep2}
        options={{headerShown: false, header: () => <HeaderMain />}}
      />

      <Stack.Screen
        name="Fingerprint"
        component={Fingerprint}
        options={{headerShown: false, header: () => <HeaderMain />}}
      />
      <Stack.Screen
        name="Sign Up As Entrepreneur"
        component={SignupEntrepreneur}
        options={{headerShown: false, header: () => <HeaderMain />}}
      />
      <Stack.Screen
        name="Details"
        component={OpportunityDetails}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />
      <Stack.Screen
        name="Video Player"
        component={VideoPlayer}
        options={{headerShown: true, header: () => <HeaderMain />}}
      />

      <Stack.Screen
        name="Transaction History"
        component={TransactionHistory}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />
      <Stack.Screen
        name="CashManagement"
        component={CashManagement}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />

      <Stack.Screen
        name="Withdraw"
        component={Withdraw}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />
      <Stack.Screen
        name="Subscribe"
        component={Subscribe}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('subscribe')} />,
        }}
      />
      <Stack.Screen
        name="redeem"
        component={Redeem}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('redeem')} />,
        }}
      />
      <Stack.Screen
        name="fundDetail"
        component={FundDetail}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('fundDetails')} />,
        }}
      />
      <Stack.Screen
        name="reports"
        component={Reports}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('reports')} />,
        }}
      />
      <Stack.Screen
        name="transHistoryReport"
        component={TransactionHistoryReport}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />
      <Stack.Screen
        name="holdingReport"
        component={HoldingReport}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />

      <Stack.Screen
        name="Profile"
        component={UserProfile}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('profile')} />,
        }}
        // options={{
        //   headerShown: true,
        //   title: t('profile'),
        //   headerTitleAlign: 'center', // Center the title
        //   headerLeft: () => (
        //     <Pressable onPress={() => navigation.goBack()}>
        //       <Icon
        //         as={
        //           <Ionicons
        //             name={
        //               locale === 'ar'
        //                 ? 'chevron-forward-outline'
        //                 : 'chevron-back-outline'
        //             }
        //           />
        //         }
        //         color={colors.white}
        //         size="xl"
        //       />
        //     </Pressable>
        //   ),
        //   headerRight: () => null,
        // }}
      />
      <Stack.Screen
        name="ProfileData"
        component={ProfileData}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('profile_Data')} />,
        }}
        // options={{
        //   headerShown: true,
        //   title: t('profile'),
        //   headerTitleAlign: 'center', // Center the title
        //   headerLeft: () => (
        //     <Pressable onPress={() => navigation.goBack()}>
        //       <Icon
        //         as={
        //           <Ionicons
        //             name={
        //               locale === 'ar'
        //                 ? 'chevron-forward-outline'
        //                 : 'chevron-back-outline'
        //             }
        //           />
        //         }
        //         color={colors.white}
        //         size="xl"
        //       />
        //     </Pressable>
        //   ),
        //   headerRight: () => null,
        // }}
      />

      <Stack.Screen
        name="Change Password"
        component={ChangePassword}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('change_password')} />,
        }}
      />

      <Stack.Screen
        name="Holding"
        component={Holdings}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header title={t('holding')} />,
        }}
      />

      <Stack.Screen
        name="Edit Bank"
        component={EditBank}
        options={{headerShown: true, title: customerName}}
      />

      <Stack.Screen
        name="My Investments"
        component={MyInvestments}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <HeaderMain />,
        }}
      />

      <Stack.Screen
        name="Complaints"
        component={Complaints}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <HeaderMain />,
        }}
      />

      <Stack.Screen
        name="PaymentScreen"
        component={PaymentScreen}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />

      <Stack.Screen
        name="Notifications"
        component={Notifications}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <HeaderMain />,
        }}
      />

      <Stack.Screen
        name="FundWatch"
        component={FundWatch}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />

      <Stack.Screen
        name="Messages"
        component={Messages}
        options={{headerShown: true, title: customerName}}
      />

      <Stack.Screen
        name="GeneralAssembly"
        component={GeneralAssembly}
        options={{headerShown: true, title: customerName}}
      />

      <Stack.Screen
        name="ConflictInterestPolicy"
        component={ConflictInterestPolicy}
        options={{headerShown: true}}
      />

      <Stack.Screen
        name="Sign Up 1"
        component={SignUpStep1}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Step1OTP"
        component={Step1OTP}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Step2OTP"
        component={Step2OTP}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PDFView"
        component={PDFView}
        options={{
          headerShown: true,
          title: customerName,
          header: () => <Header />,
        }}
      />

      <Stack.Screen
        name="Help and Support"
        component={HelpSupport}
        options={{headerShown: true, title: customerName}}
      />

      <Stack.Screen
        name="Account Created"
        component={AccountCreated}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Forget Password"
        component={ForgetPassword}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Change Password 2"
        component={ChangePassword2}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="Pin Login"
        component={PinLogin}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="CreateExistingUserPin"
        component={CreateExistingUserPin}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="ChangePin"
        component={ChangePin}
        options={{headerShown: true, title: customerName}}
      />

      <Stack.Screen name="OTP" component={OTP} options={{headerShown: false}} />

      <Stack.Screen
        name="CreatePin"
        component={CreatePin}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="AGMDetail"
        component={AGMDetail}
        options={{headerShown: true}}
      />

      <Stack.Screen
        name="Test2"
        component={Test2}
        options={{headerShown: true}}
      />
      <Stack.Screen
        name="SetFingerprint"
        component={SetFingerprint}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="PDFViewLocal"
        component={PDFViewLocal}
        options={{
          headerShown: true,
          title: '',
          header: () => <Header />,
        }}
      />

      <Stack.Screen
        name="WebBrowserView"
        component={WebBrowserView}
        options={{
          headerShown: true,
          title: '',
          header: () => <Header />,
        }}
      />
    </Stack.Navigator>
  ) : (
    <></>
  );
};
