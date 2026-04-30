import { Methods, methodImplementations } from '../methods';

describe('Encoding and Decoding Methods', () => {
  test('Base64 encode and decode', () => {
    const input = 'Hello, World!';
    const encoded = methodImplementations[Methods.Base64].encode(input);
    expect(encoded).toBe('SGVsbG8sIFdvcmxkIQ==');
    const decoded = methodImplementations[Methods.Base64].decode(encoded);
    expect(decoded).toBe(input);
  });

  test('CaesarCipher encode and decode', () => {
    const input = 'HelloWorld';
    const encoded = methodImplementations[Methods.CaesarCipher].encode(input);
    expect(encoded).toBe('UryybJbeyq');
    const decoded = methodImplementations[Methods.CaesarCipher].decode(encoded);
    expect(decoded).toBe(input);
  });

  test('Hexadecimal encode and decode', () => {
    const input = 'Hello';
    const encoded = methodImplementations[Methods.Hexadecimal].encode(input);
    expect(encoded).toBe('48656c6c6f');
    const decoded = methodImplementations[Methods.Hexadecimal].decode(encoded);
    expect(decoded).toBe(input);
  });

  test('ReverseString encode and decode', () => {
    const input = 'Hello';
    const encoded = methodImplementations[Methods.ReverseString].encode(input);
    expect(encoded).toBe('olleH');
    const decoded = methodImplementations[Methods.ReverseString].decode(encoded);
    expect(decoded).toBe(input);
  });

  test('Base64 decode invalid input', () => {
    expect(() => methodImplementations[Methods.Base64].decode('Invalid!')).toThrow('Invalid Base64 input');
  });

  test('Hexadecimal decode invalid input', () => {
    expect(() => methodImplementations[Methods.Hexadecimal].decode('gg')).toThrow('Invalid Hexadecimal input');
  });
});