// utils/caesar.js
export function caesarEncrypt(text = '', shift) {
  const a = 'a'.charCodeAt(0);
  const A = 'A'.charCodeAt(0);
  return [...text].map(ch => {
    const code = ch.charCodeAt(0);
    if (code >= A && code <= A+25) {
      return String.fromCharCode(((code - A + shift) % 26 + 26) % 26 + A);
    }
    if (code >= a && code <= a+25) {
      return String.fromCharCode(((code - a + shift) % 26 + 26) % 26 + a);
    }
    return ch;
  }).join('');
}