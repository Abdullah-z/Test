import React, {useEffect, useState} from 'react';
import {View, Modal, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {Button, Text} from '../components';
import {useTheme, useTranslation} from '../hooks';
import CommonDataService, {USERDATA_KEY} from '../services/common-data-service';
import AsyncStorage from '@react-native-async-storage/async-storage';

const commonDataService = new CommonDataService();

const SessionExpiry = () => {
  const {colors} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [openDialog, setOpenDialog] = useState(false);

  const getData = () => {
    commonDataService.getUserByToken().then(
      (res) => {
        if (res.data === 'false') {
          setOpenDialog(true);
        }
      },
      () => {},
    );
  };

  useEffect(() => {
    getData();
    const intervalId = setInterval(getData, 1000 * 30);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <Modal
      visible={openDialog}
      transparent
      animationType="fade"
      onRequestClose={() => setOpenDialog(false)}>
      <View style={styles.overlay}>
        <View style={[styles.modalContent, {backgroundColor: colors.white}]}>
          <Text h5 center color={colors.black}>
            {t('session_expired')}
          </Text>

          <View style={styles.buttonContainer}>
            <Button
              onPress={async () => {
                setOpenDialog(false);
                await AsyncStorage.removeItem(USERDATA_KEY);
                navigation.navigate('Sign In');
              }}
              width={100}
              style={styles.okButton}
              primary>
              <Text bold color="#fff">
                {t('ok')}
              </Text>
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    width: '80%',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  buttonContainer: {
    marginTop: 25,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  okButton: {
    alignSelf: 'center',
  },
});

export default SessionExpiry;
