import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from '../hooks/';
import {useEffect} from 'react';
import RsaHelperService from './RsaHelperService';
import {constant} from './constants';
import {Alert, ScrollView, View} from 'react-native';

let STORAGE_KEY = '@user_input';
let STORAGE_KEY2 = 'storeLocale';

export const USERDATA_KEY = 'NMu4PhTzfi0q3XdWqXNOFqFfWrpRvVyh';

//process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const rsaHelper = new RsaHelperService();

export const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 50000,
  //httpsAgent: httpsAgent
});

axiosInstance.interceptors.request.use(
  async function (config: any) {
    let authData = await AsyncStorage.getItem(USERDATA_KEY).then((res) => {
      return JSON.parse(res);
    });

    let token = authData ? authData.token : '';

    console.log('token on CMD:', token);

    let locale = await AsyncStorage.getItem(STORAGE_KEY2).then((res) => {
      return res;
    });

    let appToken = await AsyncStorage.getItem('appToken').then((res) => {
      return res;
    });

    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
      'Accept-Language': locale,
      'XSRF-TOKEN': appToken,
    };
    // you can also do other modification in config
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    //console.log(response.data);
    if (response && response.data) {
      if (response.data.payload) {
        let payload = response.data.payload;

        let dPayload = rsaHelper.decryptData(payload);

        if (dPayload === 'true' || dPayload === 'false' || dPayload === '') {
          response.data = dPayload;
        } else {
          response.data = JSON.parse(dPayload);
        }
      }
    }
    return response;
  },
  (error) => {
    return Promise.reject(error.message);
  },
);

//export const REACT_APP_API_URL = 'http://192.168.5.98:1901/'; // taimoor bhai
//export const REACT_APP_API_URL = 'https://uat.ashmore.sa/appRest/'; // UAT
export const REACT_APP_API_URL = 'https://ashmore.sa/appRest/'; // PROD

export default class CommonDataService {
  fetchToken() {
    return axiosInstance
      .get(`${REACT_APP_API_URL}${constant.AUTH.ANTI_FORGERY_TOKEN}`)
      .then((res) => res);
  }
  login(email: string, password: string, sessionID: string) {
    let encData = rsaHelper.encryptWithPublicKey(
      JSON.stringify({
        email: email,
        password: password,
        sessionID: sessionID,
        device: 2,
      }),
    );
    return axiosInstance
      .post(`${REACT_APP_API_URL}${constant.AUTH.LOGIN}`, {payload: encData})
      .then((res) => res);
  }

  async postRequest(service: any, func: any, args: any) {
    //console.log(this.getKey(service, func))
    let encData = rsaHelper.encryptWithPublicKey(
      JSON.stringify({A: await this.getKey(service, func), ARGS: args}),
    );

    return axiosInstance
      .post(`${REACT_APP_API_URL}${constant.SERVICE.POST_REQUEST}`, {
        payload: encData,
      })
      .then((res) => res);
  }

  async fundTNCRequest(service: any, func: any, args: any) {
    let encData = rsaHelper.encryptWithPublicKey(
      JSON.stringify({A: await this.getKey(service, func), ARGS: args}),
    );

    return axiosInstance
      .post(
        `${REACT_APP_API_URL}${constant.SERVICE.TNC_REQUEST}`,
        {payload: encData},
        {responseType: 'blob'},
      )
      .then((res) => res);
  }

  async portalReportRequest(args: any) {
    // let encData = rsaHelper.encryptWithPublicKey(JSON.stringify(args));
    let encData = args;

    return axiosInstance
      .post(
        `${REACT_APP_API_URL}${constant.SERVICE.REPORT_REQUEST}`,
        args,
        // {payload: encData},
        {
          responseType: 'blob',
        },
      )
      .then((res) => res);
  }

  postRequestServiceId(a: any, args: any) {
    let encData = rsaHelper.encryptWithPublicKey(
      JSON.stringify({A: a, ARGS: args}),
    );
    return axiosInstance
      .post(`${REACT_APP_API_URL}${constant.SERVICE.POST_REQUEST}`, {
        payload: encData,
      })
      .then((res) => res);
  }

  async sendOTP(
    cr01_id: number,
    am03_id: string,
    loginid: string,
    sessionId: string,
    otpType: string,
  ) {
    let encData = rsaHelper.encryptWithPublicKey(
      JSON.stringify({
        cr01_id: cr01_id,
        am03_id: am03_id,
        loginid: loginid,
        sessionId: sessionId,
        otpType: otpType,
      }),
    );

    return axiosInstance
      .post(`${REACT_APP_API_URL}${constant.AUTH.sendOTP}`, {payload: encData})
      .then((res) => res);
  }

  async verifyOTP(
    am03_id: string,
    sessionId: string,
    sms_code: string,
    email_code: string,
    otpType: string,
  ) {
    let encData = rsaHelper.encryptWithPublicKey(
      JSON.stringify({
        am03_id: am03_id,
        sessionId: sessionId,
        sms_code: sms_code,
        email_code: email_code,
        otpType: otpType,
      }),
    );

    return axiosInstance
      .post(`${REACT_APP_API_URL}${constant.AUTH.verifyOTP}`, {
        payload: encData,
      })
      .then((res) => res);
  }

  async postReportRequest(service: any, func: any, args: any) {
    try {
      // Build the key
      const key = await this.getKey(service, func);

      // Encode args to Base64
      const encodedArgs = global.btoa(unescape(encodeURIComponent(args)));

      // Build payload
      const data = JSON.stringify({
        A: key,
        ARGS: encodedArgs,
      });

      // Call API
      return axiosInstance.post(
        `${REACT_APP_API_URL}${constant.SERVICE.POST_DOCUMENT_REQUEST}`,
        {payload: data},
      );
    } catch (error) {
      console.error('postReportRequest error:', error);
      throw error;
    }
  }

  getIPAddress() {
    return axiosInstance
      .get(`${REACT_APP_API_URL}${'auth/getIp'}`)
      .then((res) => res);
  }

  systemConfig() {
    return axiosInstance
      .get(`${REACT_APP_API_URL}${constant.SERVICE.SYS_CONFIG}`)
      .then((res) => res);
  }

  getUserByToken() {
    return axiosInstance
      .get(`${REACT_APP_API_URL}auth/get-user-detail-token`)
      .then((res) => res);
  }

  executeApiCall(path, data) {
    return axiosInstance
      .post(`${REACT_APP_API_URL}${path}`, data)
      .then((res) => res);
  }

  fetchData(path) {
    return axiosInstance.get(`${REACT_APP_API_URL}${path}`).then((res) => res);
  }

  uploadDocument(path, document) {
    var data = new FormData();
    data.append('file', document);
    return axiosInstance
      .post(`${REACT_APP_API_URL}${path}`, data)
      .then((res) => res);
  }

  async getKey(service: any, func: any) {
    try {
      let authData = await AsyncStorage.getItem(USERDATA_KEY).then((res) => {
        return JSON.parse(res);
      });

      let apiList = authData.api;

      if (apiList) {
        let api = apiList.find((x) => x.api === service && x.method === func);

        if (api) {
          return api.key;
        }
      }

      return '';
    } catch (error) {
      console.error(error);
      return '';
    }
  }

  async getAccessToken() {
    try {
      let authData = await AsyncStorage.getItem(USERDATA_KEY).then((res) => {
        return JSON.parse(res);
      });

      return authData ? authData.token : '';
    } catch (error) {
      console.error(error);
      return '';
    }
  }
}

export const numberWithCommas = (x, decimals) => {
  if (x) {
    let _d = decimals ? decimals : 2;
    if (x >= 0) {
      let val = parseFloat(parseFloat(x.toString()).toFixed(decimals))
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      let values = val.split('.');
      if (values.length === 2) {
        return `${values[0]}.${values[1].replace(',', '')}`;
      } else {
        return `${values[0]}.00`;
      }
    } else {
      let val = `(${parseFloat(
        (-1 * parseFloat(x.toString())).toFixed(decimals),
      )
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',')})`;
      let values = val.split('.');
      if (values.length === 2) {
        return `${values[0]}.${values[1].replace(',', '')}`;
      } else {
        return `${values[0]}.00`;
      }
    }
  } else {
    return '-';
  }
};

export const customConfirmationWithTitle = (
  t: any,
  title: any,
  confirmMessage: string,
  isAlert: boolean,
  callBack?: () => void,
  callBackNo?: () => void,
) => {
  let actions = [];
  if (isAlert) {
    actions.push({text: t('ok'), onPress: () => callBack()});
  }
  Alert.alert(
    //title
    title,
    //body
    confirmMessage,
    actions,
    // [

    //   { text: 'Yes', onPress: () => callBack() },
    //   {
    //     text: 'No',
    //     onPress: () => console.log('No Pressed'),
    //     style: 'cancel',
    //   },
    // ],
    {cancelable: false},
    //clicking out side of alert will not cancel
  );
};

export const getUserDetail = async () => {
  try {
    let userVal = await AsyncStorage.getItem(USERDATA_KEY);
    const authData = JSON.parse(userVal);
    if (authData) {
      authData.UserName =
        JSON.parse(rsaHelper.decryptData(authData.UserName)) === null
          ? authData.UserName
          : JSON.parse(rsaHelper.decryptData(authData.UserName));
      authData.user_id = JSON.parse(rsaHelper.decryptData(authData.user_id));
      authData.mobile_no = JSON.parse(
        rsaHelper.decryptData(authData.mobile_no),
      );
      authData.email = JSON.parse(rsaHelper.decryptData(authData.email));
      authData.crm_no =
        authData.crm_no == null
          ? null
          : JSON.parse(rsaHelper.decryptData(authData.crm_no));
      authData.crm_name =
        authData.crm_name == null
          ? null
          : JSON.parse(rsaHelper.decryptData(authData.crm_name));
      authData.crm_name_sec =
        authData.crm_name_sec == null
          ? null
          : JSON.parse(rsaHelper.decryptData(authData.crm_name_sec));
      authData.name =
        authData.name == null ? null : rsaHelper.decryptData(authData.name);
      authData.cr01_id =
        authData.cr01_id == null
          ? null
          : JSON.parse(rsaHelper.decryptData(authData.cr01_id));
    }
    return authData;
  } catch (error) {
    console.error(error);
    return '';
  }
};

export const decryptData = (data) => {
  return rsaHelper.decryptData(data);
};

export const getLatestToken = async (): Promise<string> => {
  try {
    const storedAuth = await AsyncStorage.getItem(USERDATA_KEY);
    if (!storedAuth) {
      return '';
    }

    const authData = JSON.parse(storedAuth);
    return authData?.token || '';
  } catch (error) {
    console.error('Error reading token from storage:', error);
    return '';
  }
};

export const downloadFile = async (url, fileName) => {};
