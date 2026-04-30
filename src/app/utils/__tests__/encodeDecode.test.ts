import { encode, decode, Methods } from '../encodeDecode';

describe('encodeDecode', () => {
  test('encode and decode with Base64', () => {
    const input = 'Hello, World!';
    const encoded = encode(Methods.Base64, input);
    expect(encoded).toBe('SGVsbG8sIFdvcmxkIQ==');
    const decoded = decode(Methods.Base64, encoded);
    expect(decoded).toBe(input);
  });

  test('encode and decode with CaesarCipher', () => {
    const input = 'HelloWorld';
    const encoded = encode(Methods.CaesarCipher, input);
    expect(encoded).toBe('UryybJbeyq');
    const decoded = decode(Methods.CaesarCipher, encoded);
    expect(decoded).toBe(input);
  });

  test('encode and decode with Hexadecimal', () => {
    const input = 'Hello';
    const encoded = encode(Methods.Hexadecimal, input);
    expect(encoded).toBe('48656c6c6f');
    const decoded = decode(Methods.Hexadecimal, encoded);
    expect(decoded).toBe(input);
  });

  test('encode and decode with ReverseString', () => {
    const input = 'Hello';
    const encoded = encode(Methods.ReverseString, input);
    expect(encoded).toBe('olleH');
    const decoded = decode(Methods.ReverseString, encoded);
    expect(decoded).toBe(input);
  });

  test('encode with empty input throws error', () => {
    expect(() => encode(Methods.Base64, '')).toThrow('Input cannot be empty');
  });

  test('decode with empty input throws error', () => {
    expect(() => decode(Methods.Base64, '')).toThrow('Input cannot be empty');
  });
});