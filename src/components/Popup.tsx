import React, {useState} from 'react';
import {Alert, View} from 'react-native';
import Modal from 'react-native-modal';
import Block from './Block';
import Button from './Button';
import Input from './Input';
import Text from './Text';
import {useData, useTheme, useTranslation} from '../hooks';
import {ScrollView} from 'react-native-gesture-handler';
import {t} from 'i18n-js';
import CommonDataService from '../services/common-data-service';
import {SERVICE_ROUTE} from '../services/endpoints';
import Loading from './Loading';
import {useNavigation} from '@react-navigation/core';

function Popup() {
  const navigation = useNavigation();
  const commonDataService = new CommonDataService();
  const {colors, sizes} = useTheme();
  const [isModalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState();
  const [amount, setAmount] = useState();

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleWithdraw = () => {
    setLoading(true);
    commonDataService
      .executeApiCall(SERVICE_ROUTE.WITHDRAW_REQUEST, {
        Amount: amount,
        Remarks: message,
      })
      .then((res) => {
    
        setLoading(false);
        res.data.Status === 1
          ? Alert.alert('Success', res.data.Message, [
              {
                text: 'Close',
                style: 'cancel',
              },
            ])
          : Alert.alert('Error', res.data.Message, [
              {
                text: 'Close',
                style: 'cancel',
              },
            ]);
      });
  };

  return (
    <Block align="center">
      <View style={{flexDirection: 'row', backgroundColor: colors.primary}}>
        <Button
          radius={100}
          width={'40%'}
          marginHorizontal={sizes.sm}
          onPress={toggleModal}
          color={'white'}
          marginVertical={sizes.s}>
          <Text semibold color={colors.primary}>
            {t('Withdraw')}
          </Text>
        </Button>
        <Button
          radius={100}
          width={'40%'}
          marginHorizontal={sizes.sm}
          onPress={() => {
            navigation.navigate('Edit Bank');
          }}
          color={'white'}
          marginVertical={sizes.s}>
          <Text color={colors.primary} semibold>
            {t('UpdateIBAN')}
          </Text>
        </Button>
      </View>
      {loading ? (
        <Loading />
      ) : (
        <Modal
          isVisible={isModalVisible}
          style={{
            marginHorizontal: '5%',
            alignItems: 'center',
            marginTop: '50%',
          }}>
          <ScrollView>
            <Block card align="center" justify="center">
              <Text h5 marginTop={sizes.sm} color={colors.primary}>
                {t('WithdrawRequest')}
              </Text>
              <Block width={'100%'}>
                <Input
                  marginVertical={sizes.sm}
                  autoCapitalize="none"
                  keyboardType="number-pad"
                  placeholder={t('Amount')}
                  onChangeText={(value) => setAmount(value)}
                />
                <Input
                  marginBottom={sizes.sm}
                  autoCapitalize="none"
                  keyboardType="default"
                  placeholder={t('Message')}
                  onChangeText={(value) => setMessage(value)}
                />

                <Block row align="center">
                  <Button
                    width={'40%'}
                    marginHorizontal={sizes.sm}
                    onPress={toggleModal}
                    primary
                    solid
                    color={'red'}
                    marginVertical={sizes.s}>
                    <Text bold primary transform="uppercase" color={'#fff'}>
                      {t('Cancel')}
                    </Text>
                  </Button>
                  <Button
                    onPress={() =>
                      amount > 0
                        ? handleWithdraw()
                        : Alert.alert(
                            'Error',
                            'Amount should be greater than 0',
                            [
                              {
                                text: 'Close',
                                style: 'cancel',
                              },
                            ],
                          )
                    }
                    width={'40%'}
                    marginHorizontal={sizes.sm}
                    primary
                    solid
                    marginVertical={sizes.s}>
                    <Text bold primary transform="uppercase" color={'#fff'}>
                      {t('Submit')}
                    </Text>
                  </Button>
                </Block>
              </Block>
            </Block>
          </ScrollView>
        </Modal>
      )}
    </Block>
  );
}

export default Popup;
