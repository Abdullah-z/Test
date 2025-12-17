import {Alert, Pressable, ScrollView, View, TextInput} from 'react-native';
import React, {useState} from 'react';
import {Block, Button, Text} from '../components';
import {useTheme, useTranslation, useData} from '../hooks/';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CommonDataService from '../services/common-data-service';
import {useNavigation} from '@react-navigation/core';
import DisableScreenshot from '../components/DisableScreenshot';
import {ErrorMessage, Formik} from 'formik';
import * as yup from 'yup';
import Loading from '../components/Loading';

const ChangePassword = () => {
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const {locale} = useTranslation();
  const {isDark} = useData();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const commonDataService = new CommonDataService();
  const navigation = useNavigation();

  const [passwordVisible, setPasswordVisible] = useState({
    current: true,
    new: true,
    confirm: true,
  });

  function checkPassword(str) {
    var re = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,15}$/;
    return re.test(str);
  }

  const handleChangePassword = () => {
    if (!checkPassword(newPassword)) {
      Alert.alert(t('error'), t('password_pattren_error'));
      return;
    }

    if (newPassword != confirmPassword) {
      Alert.alert(t('error'), t('confirmPassword_error'));
      return;
    }

    setLoading(true);
    commonDataService
      .postRequest(
        'Client_Portal',
        'change_password',
        JSON.stringify([currentPassword, newPassword, confirmPassword]),
      )
      .then(
        (res: any) => {
          setLoading(false);
          if (res.data.status) {
            Alert.alert(
              t('alert'),
              locale === 'ar' ? res.data.msg_ar : res.data.msg,
              [{text: 'OK', onPress: () => navigation.goBack()}],
            );
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
          } else {
            Alert.alert(
              t('alert'),
              locale === 'ar' ? res.data.msg_ar : res.data.msg,
            );
          }
        },
        () => {
          setLoading(false);
        },
      );
  };

  const validationSchema = () => {
    return yup.object().shape({
      currentPassword: yup.string().required(t('required')),
      newPassword: yup.string().required(t('required')),
      confirmPassword: yup.string().required(t('required')),
    });
  };

  const handleFormSubmit = () => {
    handleChangePassword();
  };

  const reset = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const renderPasswordInput = (
    value,
    setValue,
    fieldName,
    isVisible,
    toggleVisible,
    placeholder = '',
  ) => (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: isDark ? colors.card : '#fff',
        borderColor: isDark ? colors.border : '#dedede',
        borderWidth: 1,
        height: 40,
        marginTop: sizes.s,
      }}>
      <TextInput
        value={value}
        secureTextEntry={isVisible}
        autoCapitalize="none"
        placeholder={placeholder}
        placeholderTextColor={isDark ? colors.muted : '#999'}
        maxLength={15}
        onChangeText={(val) => setValue(val)}
        style={{
          flex: 1,
          color: colors.text,
          textAlign: locale === 'ar' ? 'right' : 'left',
          paddingHorizontal: 10,
        }}
      />
      <Pressable onPress={toggleVisible} style={{paddingHorizontal: 8}}>
        <Ionicons
          name={isVisible ? 'eye' : 'eye-off'}
          size={20}
          color={isDark ? colors.white : '#444'}
        />
      </Pressable>
    </View>
  );

  return loading ? (
    <Loading />
  ) : (
    <>
      <DisableScreenshot />
      <ScrollView>
        <Formik
          enableReinitialize={true}
          initialValues={{
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
          }}
          validationSchema={validationSchema}
          onSubmit={handleFormSubmit}>
          {({handleSubmit, values, errors, touched, setFieldValue}) => (
            <View>
              <Block card margin={sizes.sm}>
                <View style={{marginTop: sizes.sm}}>
                  <Text bold>
                    {t('current_password')} <Text danger>*</Text>
                  </Text>
                  {renderPasswordInput(
                    currentPassword,
                    (val) => {
                      setFieldValue('currentPassword', val);
                      setCurrentPassword(val);
                    },
                    'currentPassword',
                    passwordVisible.current,
                    () =>
                      setPasswordVisible((c) => ({
                        ...c,
                        current: !c.current,
                      })),
                  )}
                  {touched.currentPassword && errors.currentPassword && (
                    <Text color={colors.danger}>
                      <ErrorMessage name="currentPassword" />
                    </Text>
                  )}

                  <Text bold marginTop={sizes.s}>
                    {t('new_password')} <Text danger>*</Text>
                  </Text>
                  {renderPasswordInput(
                    newPassword,
                    (val) => {
                      setFieldValue('newPassword', val);
                      setNewPassword(val);
                    },
                    'newPassword',
                    passwordVisible.new,
                    () =>
                      setPasswordVisible((c) => ({
                        ...c,
                        new: !c.new,
                      })),
                  )}
                  {touched.newPassword && errors.newPassword && (
                    <Text color={colors.danger} marginBottom={sizes.xs}>
                      <ErrorMessage name="newPassword" />
                    </Text>
                  )}

                  <Text bold marginTop={sizes.s}>
                    {t('confirm_new_password')} <Text danger>*</Text>
                  </Text>
                  {renderPasswordInput(
                    confirmPassword,
                    (val) => {
                      setFieldValue('confirmPassword', val);
                      setConfirmPassword(val);
                    },
                    'confirmPassword',
                    passwordVisible.confirm,
                    () =>
                      setPasswordVisible((c) => ({
                        ...c,
                        confirm: !c.confirm,
                      })),
                  )}
                  {touched.confirmPassword && errors.confirmPassword && (
                    <Text color={colors.danger}>
                      <ErrorMessage name="confirmPassword" />
                    </Text>
                  )}
                </View>
              </Block>

              <Block margin={sizes.sm} marginTop={0}>
                <Text danger>*{t('required')}</Text>
                <Text
                  size={14}
                  center
                  color={colors.heading}
                  marginBottom={sizes.sm}>
                  {t('password_pattren_error')}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    marginVertical: sizes.sm,
                  }}>
                  <Button
                    onPress={reset}
                    width={'45%'}
                    style={{backgroundColor: '#d6dfe6'}}
                    color={'#ddd'}>
                    <Text bold primary color={'#444'}>
                      {t('reset')}
                    </Text>
                  </Button>

                  <Button
                    width={'45%'}
                    color={colors.buttonColor}
                    marginHorizontal={sizes.sm}
                    onPress={() => handleSubmit()}>
                    <Text bold primary color={'#fff'}>
                      {t('update')}
                    </Text>
                  </Button>
                </View>
              </Block>
            </View>
          )}
        </Formik>
      </ScrollView>
    </>
  );
};

export default ChangePassword;
