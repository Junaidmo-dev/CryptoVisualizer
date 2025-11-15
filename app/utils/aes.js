import CryptoJS from "crypto-js";
export const aesEncrypt = (t, k) => CryptoJS.AES.encrypt(t, k).toString();
export const aesDecrypt = (c, k) => CryptoJS.AES.decrypt(c, k).toString(CryptoJS.enc.Utf8);
