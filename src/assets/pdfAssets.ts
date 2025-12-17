// src/assets/pdfAssets.ts
import {Asset} from 'expo-asset';

export const termsPdf = Asset.fromModule(
  // @ts-ignore
  require('./terms.pdf'),
);
