import {View, Image} from 'react-native';
import React from 'react';

import {useData, useTheme, useTranslation} from '../hooks/';

const MekyalLogo = (props) => {
  const {locale} = useTranslation();
  const {assets, sizes} = useTheme();
  const {isDark} = useData();

  return (
    <View style={{justifyContent: 'center', alignItems: 'center'}}>
      <Image
        resizeMode="contain"
        source={
          props?.profile
            ? !isDark
              ? assets.mekyalar
              : assets.mekyalen
            : assets.mekyalar
        }
        style={{height: props.height, width: props.width}}
      />
    </View>
  );
};

export default MekyalLogo;
