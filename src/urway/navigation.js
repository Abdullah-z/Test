import React from 'react';
import {createStackNavigator, createAppContainer} from 'react-navigation';

import HomeScreen from './home';
import PaymentScreen from './payment';
import ResponseScreen from './response';

const HomeStack = createStackNavigator(
  {
    Home: {screen: HomeScreen},
    Response: {screen: ResponseScreen},
  },
  {
    headerMode: 'none',
  },
);

const MainStack = createStackNavigator(
  {
    Main: {screen: HomeStack},
    Payment: {screen: PaymentScreen},
  },
  {
    headerMode: 'none',
    mode: 'modal',
  },
);

const AppStack = createAppContainer(MainStack);

export default AppStack;
