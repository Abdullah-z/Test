import {View, Modal, Pressable, StyleSheet} from 'react-native';
import React from 'react';
import {useData, useTheme, useTranslation} from '../hooks';
import Text from './Text';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {USERDATA_KEY} from '../services/common-data-service';

export default function CustomAlert(props) {
  const {colors, sizes} = useTheme();
  const {show_Alert, setShow_Alert, isDark} = useData();

  const {t} = useTranslation();
  const navigation = useNavigation();

  return props.type === 'logout' ? (
    <Modal
      animationType="slide"
      transparent={true}
      visible={show_Alert}
      onRequestClose={() => setShow_Alert(false)}>
      <View style={styles.overlay}>
        <View
          style={{
            width: 300,
            backgroundColor: colors.card,

            padding: 20,
            elevation: 5,
          }}>
          <Text color={colors.text} h4>
            {t('alert')}
          </Text>
          <Text color={colors.text} style={{marginVertical: sizes.sm}} h5>
            {t('logout_popup')}
          </Text>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={{width: '45%'}}>
              <Pressable
                style={{
                  backgroundColor: colors.gray,
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
                onPress={() => setShow_Alert(false)}>
                <Text
                  color={colors.black}
                  style={{color: colors.black, alignSelf: 'center'}}>
                  {t('cancel')}
                </Text>
              </Pressable>
            </View>

            <View style={{width: '45%'}}>
              <Pressable
                style={{
                  backgroundColor: colors.danger,
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
                onPress={async () => {
                  setShow_Alert(false);
                  await AsyncStorage.removeItem(USERDATA_KEY);
                  navigation.reset({index: 0, routes: [{name: 'Sign In'}]});
                }}>
                <Text
                  color={colors.white}
                  style={{color: colors.white, alignSelf: 'center'}}>
                  {t('Logout')}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  ) : props.type === 'change_password' ? (
    <Modal
      animationType="slide"
      transparent={true}
      visible={show_Alert}
      onRequestClose={() => setShow_Alert(false)}>
      <View style={styles.overlay}>
        <View
          style={{
            width: 300,
            backgroundColor: colors.card,

            padding: 20,
            elevation: 5,
          }}>
          <Text color={colors.text} h4>
            {props?.title}
          </Text>
          <Text color={colors.text} style={{marginVertical: sizes.sm}} h5>
            {props?.message}
          </Text>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={{width: '45%'}}>
              <Pressable
                style={{
                  backgroundColor: colors.gray,
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
                onPress={() => setShow_Alert(false)}>
                <Text
                  color={colors.black}
                  style={{color: colors.black, alignSelf: 'center'}}>
                  {t('cancel')}
                </Text>
              </Pressable>
            </View>

            <View style={{width: '45%'}}>
              <Pressable
                style={{
                  backgroundColor: colors.primary,
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
                onPress={async () => {
                  setShow_Alert(false);
                  if (props?.onConfirm && props?.success) {
                    props.onConfirm();
                  }
                }}>
                <Text style={{color: colors.text, alignSelf: 'center'}}>
                  {t('ok')}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  ) : (
    <Modal
      animationType="slide"
      transparent={true}
      visible={show_Alert}
      onRequestClose={() => setShow_Alert(false)}>
      <View style={styles.overlay}>
        <View
          style={{
            width: 300,
            backgroundColor: colors.card,

            padding: 20,
            elevation: 5,
          }}>
          <Text color={colors.text} h4>
            {props?.title}
          </Text>
          <Text color={colors.text} style={{marginVertical: sizes.sm}} h5>
            {props?.message}
          </Text>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={{width: '45%'}}>
              <Pressable
                style={{
                  backgroundColor: colors.gray,
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
                onPress={() => setShow_Alert(false)}>
                <Text
                  color={colors.black}
                  style={{color: colors.black, alignSelf: 'center'}}>
                  {t('cancel')}sadsa
                </Text>
              </Pressable>
            </View>

            <View style={{width: '45%'}}>
              <Pressable
                style={{
                  backgroundColor: colors.danger,
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                }}
                onPress={async () => {
                  setShow_Alert(false);
                  if (props?.onConfirm) {
                    props.onConfirm();
                  }
                }}>
                <Text style={{color: colors.white, alignSelf: 'center'}}>
                  {t('ok')}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // dim background
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 300,
    backgroundColor: '#000',

    padding: 20,

    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
  },
  modalText: {
    fontSize: 18,
    marginBottom: 15,
    color: '#000',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#0000',
  },
});
