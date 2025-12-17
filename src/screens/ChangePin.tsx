import {View, ScrollView} from 'react-native';
import React from 'react';
import MekyalLogo from '../components/MekyalLogo';
import {Block, Button, Input, Text} from '../components';
import {useData, useTheme, useTranslation} from '../hooks';

const ChangePin = () => {
  const {colors, sizes} = useTheme();
  const {t} = useTranslation();
  return (
    <ScrollView style={{paddingTop: sizes.padding}}>
     
      <View style={{margin: sizes.sm}}>
        <Block>
          <View>
            <Text h4 color={colors.heading} marginBottom={sizes.sm}>
              {t('ChangePin')}
            </Text>
          </View>
          <View>
            <View style={{marginTop: sizes.sm}}>
              <Input
                secureTextEntry
                autoCapitalize="none"
                marginBottom={sizes.sm}
                label={t('NewPinCode')}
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

              <Text size={12} color={colors.heading} marginBottom={sizes.sm}>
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
                  //   onPress={() =>
                  //     checkPassword(password)
                  //       ? password === password2
                  //         ? handleChangePassword()
                  //         : Alert.alert('Error', t('PasswordsNotMatch'), [
                  //             {
                  //               text: t('Close'),
                  //               style: 'cancel',
                  //             },
                  //           ])
                  //       : Alert.alert('Error', t('Password_Strength'), [
                  //           {
                  //             text: t('Close'),
                  //             style: 'cancel',
                  //           },
                  //         ])
                  //   }
                >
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
  );
};

export default ChangePin;
