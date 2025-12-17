import {View, Text} from 'react-native';
import React from 'react';

const NumberWithCommas = (x) => {
  return x == undefined
    ? ''
    : x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export default NumberWithCommas;
