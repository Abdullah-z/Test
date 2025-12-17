import 'react-native-gesture-handler';
import React, {useState, useEffect, useRef} from 'react';
import {Alert} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import * as ScreenCapture from 'expo-screen-capture';
import {usePreventScreenCapture} from 'expo-screen-capture';
import UserInactivity from 'react-native-user-inactivity';

import {DataProvider, useData, useTranslation} from './src/hooks';
import AppNavigation from './src/navigation/App';
import {navigationRef} from './src/services/NavigationService';
import CommonDataService, {
  USERDATA_KEY,
} from './src/services/common-data-service';
import {GluestackUIProvider} from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

// ─────────────────────────────────────────────
// Notification handler setup
// ─────────────────────────────────────────────
// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: false,
//     shouldSetBadge: false,
//   }),
// });

const commonDataService = new CommonDataService();

// ─────────────────────────────────────────────
// Rooted device check
// ─────────────────────────────────────────────
const showRootedAlert = () => {
  Alert.alert(
    'Security Alert',
    'This device appears to be rooted or jailbroken. The app cannot run in this state.',
    [
      {
        text: 'Exit',
        onPress: () => {
          showRootedAlert(); // loop again
        },
      },
    ],
    {cancelable: false},
  );
};

const checkRootStatus = async () => {
  const isRooted = await Device.isRootedExperimentalAsync();
  if (isRooted) {
    showRootedAlert();
  }
};

// ─────────────────────────────────────────────
// Main App Component
// ─────────────────────────────────────────────
export default function App() {
  useEffect(() => {
    checkRootStatus();
  }, []);

  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

// ─────────────────────────────────────────────
// Inner App content (has access to DataProvider)
// ─────────────────────────────────────────────
function AppContent() {
  const {isDark} = useData(); // or useTranslation() if dark mode is stored there
  const [active, setActive] = useState(true);
  const [timer] = useState(1000 * 60 * 2 * 99999);

  // ───────────────────────────────
  // Handle session timeout
  // ───────────────────────────────
  const showInactivityAlert = () => {
    Alert.alert(
      'Session Timeout',
      'Your Session Has Expired. Please Login Again. \n لقد انتهت جلستك، الرجاء تسجيل الدخول مرة أخرى.',
      [
        {
          text: 'Logout',
          onPress: async () => {
            await AsyncStorage.removeItem(USERDATA_KEY);
            const navigation = navigationRef.current;
            setActive(true);
            if (navigation) {
              navigation.reset({index: 0, routes: [{name: 'Sign In2'}]});
            }
          },
        },
      ],
    );
  };

  async function readToken() {
    const res = await AsyncStorage.getItem(USERDATA_KEY);
    if (res) {
      if (!active) showInactivityAlert();
    }
  }

  useEffect(() => {
    readToken();
  }, [active]);

  // ───────────────────────────────
  // Render UI
  // ───────────────────────────────
  return (
    <GluestackUIProvider mode={isDark ? 'dark' : 'light'}>
      <UserInactivity
        isActive={active}
        timeForInactivity={timer}
        onAction={(isActive) => setActive(isActive)}>
        <AppNavigation />
      </UserInactivity>
    </GluestackUIProvider>
  );
}

// ─────────────────────────────────────────────
// Optional: Push Notification Example
// ─────────────────────────────────────────────
// async function sendPushNotification(expoPushToken) {
//   const message = {
//     to: expoPushToken,
//     sound: 'default',
//     title: 'Original Title',
//     body: 'And here is the body!',
//     data: {someData: 'goes here'},
//   };

//   await fetch('https://exp.host/--/api/v2/push/send', {
//     method: 'POST',
//     headers: {
//       Accept: 'application/json',
//       'Accept-encoding': 'gzip, deflate',
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(message),
//   });
// }
