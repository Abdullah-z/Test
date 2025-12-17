import * as CryptoJS from 'crypto-js';
import RsaHelperService, { Base64 } from '../services/RsaHelperService';


const rsaHelper = new RsaHelperService();

export const RandomString = (length: number) => {
  var result = '';
  const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
  return result;
}
export const strToUtf16Bytes = (val)=> {
  const result = [];
  for (let i = 0; i < val.length; i++) {
      result.push(val.charCodeAt(i));
  }
  return result;
}

export const encryptData = (payload: string) => {
  const key = RandomString(32);
  const _iv = RandomString(16);
  const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(payload.toString()), CryptoJS.enc.Utf8.parse(key),
    {
      keySize: 32,
      iv: CryptoJS.enc.Utf8.parse(_iv),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    
  var keyByteArray = strToUtf16Bytes(key);
  var ivByteArray = strToUtf16Bytes(_iv);
  var ennctByteArray = strToUtf16Bytes(encrypted.toString());
  var byteArray = [...keyByteArray, ...ivByteArray, ...ennctByteArray];

  return arrayBufferToBase64(byteArray);
}
export const arrayBufferToBase64= ( buffer )=> {
  var binary = '';
  var bytes = new Uint8Array( buffer );
  var len = bytes.byteLength;
  for (var i = 0; i < len; i++) {
      binary += String.fromCharCode( bytes[ i ] );
  }
  return Base64.btoa( binary );
}
export const getRBACHeaderDetail = (userId, screenId, entId, nin) => {
  return encryptData(JSON.stringify({ "us": userId, "sc": screenId, "ent": entId, "rol": 0 , nin: nin}));
}
export const decryptData = (payload)=> {
  if (payload) {
    var bData = base64ToArrayBuffer(payload);
    let keyArray = new Uint8Array(bData.slice(0,32));
    let ivArray = new Uint8Array(bData.slice(32,48));
    let dataArray = new Uint8Array(bData.slice(48));

    let keyString = String.fromCharCode(...keyArray);
    let ivString = String.fromCharCode(...ivArray);
    let encDataString = String.fromCharCode(...dataArray);
    var decrypted = CryptoJS.AES.decrypt({ ciphertext: CryptoJS.enc.Base64.parse(encDataString) }, CryptoJS.enc.Utf8.parse(keyString), 
    { iv: CryptoJS.enc.Utf8.parse(ivString),
      keySize: 32,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
     });
    return decrypted.toString(CryptoJS.enc.Utf8);
  }
}
function base64ToArrayBuffer(base64) {
  var binaryString = Base64.atob(base64);
  var bytes = new Uint8Array(binaryString.length);
  for (var i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}
