import {Dimensions, Platform} from 'react-native';
import {
  ICommonTheme,
  ThemeAssets,
  ThemeFonts,
  ThemeIcons,
  ThemeLineHeights,
  ThemeWeights,
} from './types';

const {width, height} = Dimensions.get('window');

// Naming source: https://developer.mozilla.org/en-US/docs/Web/CSS/font-weight#Common_weight_name_mapping
export const WEIGHTS: ThemeWeights = {
  text: 'normal',
  h1: Platform.OS === 'ios' ? '700' : 'normal',
  h2: Platform.OS === 'ios' ? '700' : 'normal',
  h3: Platform.OS === 'ios' ? '700' : 'normal',
  h4: Platform.OS === 'ios' ? '700' : 'normal',
  h5: Platform.OS === 'ios' ? '600' : 'normal',
  p: 'normal',

  thin: Platform.OS === 'ios' ? '100' : 'normal',
  extralight: Platform.OS === 'ios' ? '200' : 'normal',
  light: Platform.OS === 'ios' ? '300' : 'normal',
  normal: Platform.OS === 'ios' ? '400' : 'normal',
  medium: Platform.OS === 'ios' ? '500' : 'normal',
  semibold: Platform.OS === 'ios' ? '600' : 'normal',
  bold: Platform.OS === 'ios' ? '700' : 'normal',
  extrabold: Platform.OS === 'ios' ? '800' : 'normal',
  black: Platform.OS === 'ios' ? '900' : 'normal',
};

export const ICONS: ThemeIcons = {
  menu: require('../assets/icons/menu.png'),
  home: require('../assets/icons/home.png'),
  complaints: require('../assets/icons/complaints.png'),
  conflict: require('../assets/icons/conflict.png'),
  generalassembly: require('../assets/icons/general-assembly.png'),
  kyc: require('../assets/icons/kyc.png'),
  messages: require('../assets/icons/messages.png'),
  myinvestment: require('../assets/icons/my-investment.png'),
  notification: require('../assets/icons/notification.png'),
  transactionhistory: require('../assets/icons/transaction-history.png'),
  reports: require('../assets/icons/reports.png'),
  headerLogo: require('../assets/icons/logoWhite.png'),
  logoIcon: require('../assets/icons/logoIcon.png'),
  subIcon: require('../assets/icons/sub.png'),
  redIcon: require('../assets/icons/red.png'),
  withdrawIcon: require('../assets/icons/withdraw.png'),
};

export const ASSETS: ThemeAssets = {
  // fonts
  OpenSansLight: require('../assets/fonts/OpenSans-Light.ttf'),
  OpenSansRegular: require('../assets/fonts/OpenSans-Regular.ttf'),
  OpenSansSemiBold: require('../assets/fonts/OpenSans-SemiBold.ttf'),
  OpenSansExtraBold: require('../assets/fonts/OpenSans-ExtraBold.ttf'),
  OpenSansBold: require('../assets/fonts/OpenSans-Bold.ttf'),
  MahdiRegular: require('../assets/fonts/Cairo-Regular.ttf'),
  TajawalLight: require('../assets/fonts/Cairo-Light.ttf'),
  TajawalRegular: require('../assets/fonts/Cairo-Regular.ttf'),
  TajawalSemiBold: require('../assets/fonts/Cairo-SemiBold.ttf'),
  TajawalExtraBold: require('../assets/fonts/Cairo-ExtraBold.ttf'),
  TajawalBold: require('../assets/fonts/Cairo-Bold.ttf'),
  PTSerif: require('../assets/fonts/PTSerif-Regular.ttf'),

  // backgrounds/logo

  mekyalen: require('../../assets/Dark_Logo.png'),
  mekyalar: require('../assets/images/ar.png'),
};

export const FONTS: ThemeFonts = {
  // based on font size
  text: 'Tajawal-Regular',
  h1: 'PTSerif',
  h2: 'PTSerif',
  h3: 'PTSerif',
  h4: 'PTSerif',
  h5: 'Inter',
  p: 'Inter',

  // based on fontWeight
  thin: 'Tajawal-light',
  extralight: 'Tajawal-light',
  light: 'Tajawal-light',
  normal: 'Tajawal-Regular',
  medium: 'Tajawal-SemiBold',
  semibold: 'Tajawal-SemiBold',
  bold: 'Tajawal-Bold',
  extrabold: 'Tajawal-ExtraBold',
  black: 'Tajawal-ExtraBold',

  textEn: 'Inter',
  h1En: 'OpenSans-Bold',
  h2En: 'OpenSans-Bold',
  h3En: 'OpenSans-Bold',
  h4En: 'OpenSans-Bold',
  h5En: 'OpenSans-SemiBold',
  pEn: 'OpenSans-Regular',

  // based on fontWeight
  thinEn: 'OpenSans-Light',
  extralightEn: 'OpenSans-Light',
  lightEn: 'OpenSans-Light',
  normalEn: 'OpenSans-Light',
  mediumEn: 'OpenSans-Light',
  semiboldEn: 'OpenSans-SemiBold',
  boldEn: 'OpenSans-Bold',
  extraboldEn: 'OpenSans-Bold',
  blackEn: 'OpenSans-Bold',
};

export const LINE_HEIGHTS: ThemeLineHeights = {
  // font lineHeight
  text: 22,
  h1: 60,
  h2: 55,
  h3: 43,
  h4: 33,
  h5: 24,
  p: 22,
};

export const THEME: ICommonTheme = {
  icons: ICONS,
  assets: {...ICONS, ...ASSETS},
  fonts: FONTS,
  weights: WEIGHTS,
  lines: LINE_HEIGHTS,
  sizes: {width, height},
};
