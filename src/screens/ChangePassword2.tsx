import {View, ScrollView, Alert} from 'react-native';
import React, {useState} from 'react';
import {Block, Button, Input, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks/';
import MekyalLogo from '../components/MekyalLogo';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import {useNavigation} from '@react-navigation/core';
import DisableScreenshot from '../components/DisableScreenshot';

const ChangePassword2 = ({route}) => {
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  const commonDataService = new CommonDataService();
  const [loading, setLoading] = useState(false);
  const {Id} = route.params;
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const navigation = useNavigation();

  function checkPassword(str) {
    var re = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,15}$/;
    return re.test(str);
  }

  const handleChangePassword = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.MOBILE_CHANGE_PASSWORD, {
        Password: password,
        IdNumber: Id,
      })
      .then((res) => {
        setLoading(false);
        res.data.Status === 1
          ? Alert.alert('Success', res.data.Message, [
              {
                text: t('Close'),
                style: 'cancel',
                onPress: () => navigation.navigate('Sign In'),
              },
            ])
          : Alert.alert('Error', res.data.Message, [
              {
                text: t('Close'),
                style: 'cancel',
              },
            ]);
      });
  };

  return (
    <>
      <DisableScreenshot />
      <>
        <ScrollView style={{paddingTop: sizes.padding}}>
          <MekyalLogo />
          <View style={{margin: sizes.sm}}>
            <Block>
              <View>
                <Text h4 color={colors.heading} marginBottom={sizes.sm}>
                  {t('ChangePassword')}
                </Text>
              </View>
              <View>
                <View style={{marginTop: sizes.sm}}>
                  <Input
                    secureTextEntry
                    autoCapitalize="none"
                    marginBottom={sizes.sm}
                    label={t('NewPassword')}
                    placeholder=""
                    onChangeText={(value) => setPassword(value)}
                  />
                  <Input
                    secureTextEntry
                    autoCapitalize="none"
                    marginBottom={sizes.sm}
                    label={t('ConfirmNewPassword')}
                    placeholder=""
                    onChangeText={(value) => setPassword2(value)}
                  />

                  <Text
                    size={12}
                    color={colors.heading}
                    marginBottom={sizes.sm}>
                    {t('Password_Strength')}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      marginVertical: sizes.sm,
                    }}>
                    <Button
                      width={'40%'}
                      primary
                      marginHorizontal={sizes.sm}
                      onPress={() =>
                        checkPassword(password)
                          ? password === password2
                            ? handleChangePassword()
                            : Alert.alert('Error', t('PasswordsNotMatch'), [
                                {
                                  text: t('Close'),
                                  style: 'cancel',
                                },
                              ])
                          : Alert.alert('Error', t('Password_Strength'), [
                              {
                                text: t('Close'),
                                style: 'cancel',
                              },
                            ])
                      }>
                      <Text bold primary transform="uppercase" color={'#fff'}>
                        {t('Update')}
                      </Text>
                    </Button>
                  </View>
                </View>
              </View>
            </Block>
          </View>
        </ScrollView>
      </>
    </>
  );
};

export default ChangePassword2;
