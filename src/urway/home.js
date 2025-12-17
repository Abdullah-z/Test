import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {showMessage} from 'react-native-flash-message';

import {config} from './config';

import Dropdown from './dropdown';

class HomeScreen extends React.Component {
  constructor(props) {
    super(props);

    const languages = [
      {id: 'en', text: 'English'},
      {id: 'ar', text: 'Arabic'},
    ];
    const currencies = [
      {id: 1, text: 'SAR'},
      {id: 2, text: 'USD'},
      {id: 3, text: 'GBP'},
    ];
    const actions = [
      {id: 1, text: 'Purchase'},
      {id: 4, text: 'Pre-Authorization'},
      //{ id: 2, text: "Refund Transaction" },
      //{ id: 5, text: "Capture Transaction" },
      //{ id: 3, text: "Void Purchase" },
      //{ id: 9, text: "Void Authorization" },
      {id: 12, text: 'Tokenization'},
      {id: 13, text: 'STC Pay'},
    ];
    const operations = [
      {id: 'A', text: 'Add'},
      {id: 'U', text: 'Update'},
      {id: 'D', text: 'Delete'},
    ];
    const options = [
      {id: 0, text: 'Yes'},
      {id: 1, text: 'No'},
    ];

    this.initialState = {
      country: 'AE',
      first_name: 'John',
      last_name: 'Doe',
      address: '101 ABC Street',
      city: 'Kolkata',
      state: 'West Bengal',
      zip: '700001',
      phone_number: '9001010101',
      customerEmail: 'test@test.com',
      udf2: config.responseUrl,
      udf3: 'en',
      trackid: '',
      tranid: '',
      currency: 'SAR',
      amount: '1.00',
      action: 1,
      tokenOperation: 'A',
      cardToken: '',
      maskCardNum: '',
      tokenizationType: 0,
    };

    this.state = {
      arrLanguages: languages,
      arrCurrency: currencies,
      arrActions: actions,
      arrOperations: operations,
      arrOptions: options,
      ...this.initialState,
    };
  }

  componentDidMount() {
    this.didFocusSubscription = this.props.navigation.addListener(
      'didFocus',
      () => {
        let mask = '0123456789';
        let result = '';
        for (let i = 10; i > 0; --i) {
          result += mask[Math.floor(Math.random() * mask.length)];
        }

        const updatedState = {...this.initialState};
        updatedState.trackid = result;

        this.setState({...updatedState});
      },
    );
  }

  componentWillUnmount() {
    this.didFocusSubscription.remove();
  }

  onChangeText = (value, field) => {
    this.setState({[field]: value});
  };

  onPressAction = () => {
    const {
      country,
      first_name,
      last_name,
      address,
      city,
      state,
      zip,
      phone_number,
      customerEmail,
      udf2,
      udf3,
      trackid,
      tranid,
      currency,
      amount,
      action,
      tokenOperation,
      cardToken,
      maskCardNum,
      tokenizationType,
    } = this.state;
    if (country.trim().length == 0) {
      showMessage({message: 'Country is mandatory', type: 'danger'});
    } else if (['SA', 'AE'].includes(country) == false) {
      showMessage({
        message: 'Country should be SA or AE.(in capitals)',
        type: 'danger',
      });
    } else if (address.trim().length == 0) {
      showMessage({message: 'Address is mandatory', type: 'danger'});
    } else if (city.trim().length == 0) {
      showMessage({message: 'City is mandatory', type: 'danger'});
    } else if (state.trim().length == 0) {
      showMessage({message: 'State is mandatory', type: 'danger'});
    } else if (zip.trim().length == 0) {
      showMessage({message: 'Zip/Postal Code is mandatory', type: 'danger'});
    } else if (phone_number.trim().length == 0) {
      showMessage({message: 'Phone Number is mandatory', type: 'danger'});
    } else if (customerEmail.trim().length == 0) {
      showMessage({message: 'Email Address is mandatory', type: 'danger'});
    } else if (this.isValidEmail(customerEmail.trim()) == false) {
      showMessage({
        message: 'Email Address is in incorrect format',
        type: 'danger',
      });
    } else if (trackid.trim().length == 0) {
      showMessage({message: 'Order Id is mandatory', type: 'danger'});
    } else if (amount.trim().length == 0) {
      showMessage({message: 'Amount is mandatory', type: 'danger'});
    } else if (parseFloat(amount) <= 0) {
      showMessage({message: 'Amount should be greater then 0', type: 'danger'});
    } else if (
      action == 12 &&
      ['U', 'D'].includes(tokenOperation) &&
      cardToken.trim().length == 0
    ) {
      showMessage({
        message: 'Card Token is mandatory for tokenization',
        type: 'danger',
      });
    } else {
      this.props.navigation.navigate('Payment', {
        request: {
          country: country,
          first_name: first_name,
          last_name: last_name,
          address: address,
          city: city,
          state: state,
          zip: zip,
          phone_number: phone_number,
          customerEmail: customerEmail,
          udf2: udf2,
          udf3: udf3,
          trackid: trackid,
          tranid: tranid,
          currency: currency,
          amount: amount,
          action: action,
          tokenOperation: tokenOperation,
          cardToken: cardToken,
          maskCardNum: maskCardNum,
          tokenizationType: tokenizationType,
        },
        callBack: this.onProcessPayment,
      });
    }
  };

  isValidEmail = (email) => {
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email);
  };

  onProcessPayment = (responseData) => {
    if (responseData.status == 'success') {
      this.props.navigation.navigate('Response', {
        response: responseData.data,
      });
    } else {
      showMessage({message: responseData.error, type: 'danger'});
    }
  };

  render() {
    const {
      arrLanguages,
      arrCurrency,
      arrActions,
      arrOperations,
      arrOptions,
      country,
      first_name,
      last_name,
      address,
      city,
      state,
      zip,
      phone_number,
      customerEmail,
      udf2,
      udf3,
      trackid,
      tranid,
      currency,
      amount,
      action,
      tokenOperation,
      cardToken,
      maskCardNum,
      tokenizationType,
    } = this.state;

    const selectedLanguage = arrLanguages.find((e) => e.id === udf3) || {};
    const selectedCurrency = arrCurrency.find((e) => e.text === currency) || {};
    const selectedAction = arrActions.find((e) => e.id === action) || {};
    const selectedOperation =
      arrOperations.find((e) => e.id === tokenOperation) || {};
    const selectedOption =
      arrOptions.find((e) => e.id === tokenizationType) || {};

    return (
      <View style={styles.container}>
        <KeyboardAwareScrollView
          extraHeight={100}
          showsVerticalScrollIndicator={false}>
          <View style={styles.viewPanel}>
            <View style={styles.viewHeader}>
              <Text style={styles.txtHeader}>{'Shipping Details'}</Text>
            </View>
            <View style={styles.viewContent}>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Country:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={country}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'country');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'First Name:'}</Text>
                <TextFieldInput
                  value={first_name}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'first_name');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Last Name:'}</Text>
                <TextFieldInput
                  value={last_name}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'last_name');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Address:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={address}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'address');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'City:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={city}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'city');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'State:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={state}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'state');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Zip/Postal Code:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={zip}
                  style={styles.txtField}
                  keyboardType={'number-pad'}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'zip');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Phone Number:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={phone_number}
                  style={styles.txtField}
                  keyboardType={'number-pad'}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'phone_number');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Email Address:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={customerEmail}
                  style={styles.txtField}
                  keyboardType={'email-address'}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'customerEmail');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Response URL:'}</Text>
                <TextFieldInput
                  value={udf2}
                  disabled={true}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'udf2');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Language:(udf3)'}</Text>
                <DropDownInput
                  options={arrLanguages}
                  selected={selectedLanguage}
                  onSelect={(item, index) => {
                    this.setState({udf3: item.id});
                  }}
                />
              </View>
            </View>
          </View>
          <View style={styles.viewPanel}>
            <View style={styles.viewHeader}>
              <Text style={styles.txtHeader}>{'Order Details'}</Text>
            </View>
            <View style={styles.viewContent}>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Order ID:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={trackid}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'trackid');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Transaction ID:(For refund/capture/void)'}
                </Text>
                <TextFieldInput
                  value={tranid}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'tranid');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Currency:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <DropDownInput
                  options={arrCurrency}
                  disabled={true}
                  selected={selectedCurrency}
                  onSelect={(item, index) => {
                    this.setState({currency: item.text});
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>
                  {'Amount:'}
                  <Text style={{color: 'red'}}>{'*'}</Text>
                </Text>
                <TextFieldInput
                  value={amount}
                  style={styles.txtField}
                  keyboardType={'decimal-pad'}
                  onChangeText={(text) => {
                    const items = text.split('.');
                    let value = items[0];
                    if (items.length > 1) {
                      value += '.' + items[1].substring(0, 2);
                    }
                    this.onChangeText(value, 'amount');
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Action:'}</Text>
                <DropDownInput
                  options={arrActions}
                  selected={selectedAction}
                  onSelect={(item, index) => {
                    this.setState({action: item.id});
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Tokenization:'}</Text>
                <DropDownInput
                  options={arrOperations}
                  selected={selectedOperation}
                  onSelect={(item, index) => {
                    this.setState({tokenOperation: item.id});
                  }}
                />
              </View>
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Card Token:'}</Text>
                <TextFieldInput
                  value={cardToken}
                  style={styles.txtField}
                  onChangeText={(text) => {
                    this.onChangeText(text, 'cardToken');
                  }}
                />
              </View>
              {/* <View style={styles.viewField}>
                            <Text style={styles.lblField}>{"Masked Card Number:"}</Text>
                            <TextFieldInput
                                value={maskCardNum}
                                onChangeText={(text) => {
                                    this.onChangeText(text, "maskCardNum")
                                }}
                            />
                        </View> */}
              <View style={styles.viewField}>
                <Text style={styles.lblField}>{'Customer Present:'}</Text>
                <DropDownInput
                  options={arrOptions}
                  selected={selectedOption}
                  onSelect={(item, index) => {
                    this.setState({tokenizationType: item.id});
                  }}
                />
              </View>
            </View>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.btnAction}
            onPress={() => {
              this.onPressAction();
            }}>
            <Text style={styles.txtAction}>{'Place Order'}</Text>
          </TouchableOpacity>
        </KeyboardAwareScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: 'stretch',
  },
  viewPanel: {
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#cae9ef',
    marginHorizontal: 15,
    marginVertical: 10,
    paddingBottom: 15,
  },
  viewHeader: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: 12,
    backgroundColor: '#cfe6f0',
    borderBottomColor: '#cae9ef',
    borderBottomWidth: 1,
  },
  txtHeader: {
    fontSize: 14,
    color: '#5d82c1',
  },
  viewContent: {
    flex: 1,
    paddingHorizontal: 15,
  },
  viewField: {
    paddingTop: 10,
    alignSelf: 'stretch',
  },
  lblField: {
    fontSize: 13,
    color: 'gray',
    fontWeight: '600',
    paddingVertical: 3,
  },
  txtField: {
    height: 30,
    fontSize: 12,
    fontWeight: 'normal',
    alignSelf: 'stretch',
    paddingHorizontal: 10,
    paddingVertical: 0,
    borderColor: 'gray',
    borderRadius: 3,
    borderWidth: 1,
  },
  btnAction: {
    height: 35,
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 30,
    backgroundColor: '#3576be',
    justifyContent: 'center',
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  txtAction: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
});

const TextFieldInput = (props) => {
  const isDisabled = props.disabled === undefined ? false : props.disabled;
  const multiline = props.multiline === undefined ? false : props.multiline;
  const autoCorrect =
    props.autoCorrect === undefined ? false : props.autoCorrect;
  const spellcheck = props.spellCheck === undefined ? false : props.spellCheck;
  const tintColor = isDisabled ? 'lightgray' : 'gray';

  return (
    <TextInput
      editable={!isDisabled}
      style={[
        props.style,
        {
          height: multiline ? 70 : 30,
          borderColor: tintColor,
          color: tintColor,
        },
      ]}
      autoCapitalize={props.autoCapitalize || 'none'}
      autoCorrect={autoCorrect}
      spellCheck={spellcheck}
      clearButtonMode={props.clearButtonMode || 'while-editing'}
      value={props.value || ''}
      maxLength={props.maxLength}
      returnKeyType={props.returnKeyType || 'default'}
      keyboardType={props.keyboardType || 'default'}
      placeholderTextColor={'gray'}
      multiline={multiline}
      onChangeText={props.onChangeText}
    />
  );
};

const DropDownInput = (props) => {
  return (
    <Dropdown
      options={props.options}
      showBelow={true}
      disabled={props.disabled}
      selected={props.selected}
      defaultText={'-- Select --'}
      onSelectItem={props.onSelect}
      onDropdownClose={() => {}}
      rowKeyExtractor={(item, index) => (item.id && item.id.toString()) || 0}
      rowValueExtractor={(item, index) =>
        (item.text && item.text.toString()) || ''
      }
      maxVisible={6}
      minVerticalGap={30}
      style={stylesDropdown.dropDown}
      rowStyle={stylesDropdown.viewRow}
      selectedRowStyle={stylesDropdown.selectedRow}
      rowTextStyle={stylesDropdown.rowText}
      selectedRowTextStyle={stylesDropdown.selectedRowText}
      separatorStyle={stylesDropdown.separator}
      overlayStyle={stylesDropdown.overlay}
      inputTextStyle={stylesDropdown.inputText}
    />
  );
};

const stylesDropdown = StyleSheet.create({
  dropDown: {
    borderWidth: 1,
    alignSelf: 'stretch',
    borderColor: 'gray',
    borderRadius: 5,
    marginTop: 7,
    backgroundColor: 'white',
    height: 32,
  },
  separator: {
    height: 1,
  },
  viewRow: {
    height: 30,
    backgroundColor: 'white',
  },
  selectedRow: {
    height: 30,
    backgroundColor: '#3576be',
  },
  rowText: {
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 15,
    color: '#3576be',
  },
  selectedRowText: {
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 15,
    color: 'white',
  },
  overlay: {
    borderWidth: 1,
    borderColor: 'gray',
    backgroundColor: 'white',
    borderRadius: 5,
  },
  inputText: {
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 10 + 5,
    color: 'gray',
  },
});

export default HomeScreen;
