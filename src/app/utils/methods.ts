export enum Methods {
  Base64 = 'Base64',
  CaesarCipher = 'CaesarCipher',
  Hexadecimal = 'Hexadecimal',
  ReverseString = 'ReverseString',
  URLEncode = 'URLEncode',
  Binary = 'Binary',
  ASCII = 'ASCII',
  MorseCode = 'MorseCode',
  ROT47 = 'ROT47',
  AtbashCipher = 'AtbashCipher',
  VigenereCipher = 'VigenereCipher',
}

interface Method {
  encode: (input: string) => string;
  decode: (input: string) => string;
}

export const methodImplementations: Record<Methods, Method> = {
  [Methods.Base64]: {
    encode: (input: string) => {
      return btoa(input);
    },
    decode: (input: string) => {
      try {
        return atob(input);
      } catch {
        throw new Error('Invalid Base64 input');
      }
    },
  },
  [Methods.CaesarCipher]: {
    encode: (input: string) => {
      return input.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - base + 13) % 26) + base);
      });
    },
    decode: (input: string) => {
      return input.replace(/[a-zA-Z]/g, (char) => {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - base - 13 + 26) % 26) + base);
      });
    },
  },
  [Methods.Hexadecimal]: {
    encode: (input: string) => {
      return Array.from(input)
        .map((char) => char.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('');
    },
    decode: (input: string) => {
      if (!/^[0-9a-fA-F]+$/.test(input) || input.length % 2 !== 0) {
        throw new Error('Invalid Hexadecimal input');
      }
      let result = '';
      for (let i = 0; i < input.length; i += 2) {
        result += String.fromCharCode(parseInt(input.slice(i, i + 2), 16));
      }
      return result;
    },
  },
  [Methods.ReverseString]: {
    encode: (input: string) => {
      return input.split('').reverse().join('');
    },
    decode: (input: string) => {
      return input.split('').reverse().join('');
    },
  },
  [Methods.URLEncode]: {
    encode: (input: string) => {
      return encodeURIComponent(input);
    },
    decode: (input: string) => {
      try {
        return decodeURIComponent(input);
      } catch {
        throw new Error('Invalid URL-encoded input');
      }
    },
  },
  [Methods.Binary]: {
    encode: (input: string) => {
      return Array.from(input)
        .map((char) => char.charCodeAt(0).toString(2).padStart(8, '0'))
        .join(' ');
    },
    decode: (input: string) => {
      const binaryArray = input.trim().split(/\s+/);
      if (!binaryArray.every((bin) => /^[01]{8}$/.test(bin))) {
        throw new Error('Invalid binary input');
      }
      return binaryArray
        .map((bin) => String.fromCharCode(parseInt(bin, 2)))
        .join('');
    },
  },
  [Methods.ASCII]: {
    encode: (input: string) => {
      return Array.from(input)
        .map((char) => char.charCodeAt(0).toString())
        .join(' ');
    },
    decode: (input: string) => {
      const asciiArray = input.trim().split(/\s+/);
      if (!asciiArray.every((num) => /^\d+$/.test(num) && parseInt(num) >= 0 && parseInt(num) <= 255)) {
        throw new Error('Invalid ASCII input');
      }
      return asciiArray
        .map((num) => String.fromCharCode(parseInt(num)))
        .join('');
    },
  },
  [Methods.MorseCode]: {
    encode: (input: string) => {
      const morseMap: { [key: string]: string } = {
        'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....',
        'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.',
        'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
        'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
        '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.', ' ': '/',
      };
      return input
        .toUpperCase()
        .split('')
        .map((char) => {
          if (!morseMap[char]) throw new Error(`Invalid character for Morse code: ${char}`);
          return morseMap[char];
        })
        .join(' ');
    },
    decode: (input: string) => {
      const reverseMorseMap: { [key: string]: string } = {
        '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F', '--.': 'G', '....': 'H',
        '..': 'I', '.---': 'J', '-.-': 'K', '.-..': 'L', '--': 'M', '-.': 'N', '---': 'O', '.--.': 'P',
        '--.-': 'Q', '.-.': 'R', '...': 'S', '-': 'T', '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X',
        '-.--': 'Y', '--..': 'Z', '-----': '0', '.----': '1', '..---': '2', '...--': '3', '....-': '4',
        '.....': '5', '-....': '6', '--...': '7', '---..': '8', '----.': '9', '/': ' ',
      };
      const morseArray = input.trim().split(/\s+/);
      if (!morseArray.every((code) => reverseMorseMap[code])) {
        throw new Error('Invalid Morse code input');
      }
      return morseArray.map((code) => reverseMorseMap[code]).join('');
    },
  },
  [Methods.ROT47]: {
    encode: (input: string) => {
      return input
        .split('')
        .map((char) => {
          const code = char.charCodeAt(0);
          if (code >= 33 && code <= 126) {
            return String.fromCharCode((code - 33 + 47) % 94 + 33);
          }
          return char;
        })
        .join('');
    },
    decode: (input: string) => {
      return input
        .split('')
        .map((char) => {
          const code = char.charCodeAt(0);
          if (code >= 33 && code <= 126) {
            return String.fromCharCode((code - 33 - 47 + 94) % 94 + 33);
          }
          return char;
        })
        .join('');
    },
  },
  [Methods.AtbashCipher]: {
    encode: (input: string) => {
      return input
        .split('')
        .map((char) => {
          const code = char.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            return String.fromCharCode(90 - (code - 65));
          } else if (code >= 97 && code <= 122) {
            return String.fromCharCode(122 - (code - 97));
          }
          return char;
        })
        .join('');
    },
    decode: (input: string) => {
      return input
        .split('')
        .map((char) => {
          const code = char.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            return String.fromCharCode(90 - (code - 65));
          } else if (code >= 97 && code <= 122) {
            return String.fromCharCode(122 - (code - 97));
          }
          return char;
        })
        .join('');
    },
  },
  [Methods.VigenereCipher]: {
    encode: (input: string) => {
      const keyword = 'KEY'; // Default keyword
      let keyIndex = 0;
      return input
        .split('')
        .map((char) => {
          const code = char.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            const shift = keyword.charCodeAt(keyIndex % keyword.length) - 65;
            keyIndex++;
            return String.fromCharCode(((code - 65 + shift) % 26) + 65);
          } else if (code >= 97 && code <= 122) {
            const shift = keyword.charCodeAt(keyIndex % keyword.length) - 65;
            keyIndex++;
            return String.fromCharCode(((code - 97 + shift) % 26) + 97);
          }
          return char;
        })
        .join('');
    },
    decode: (input: string) => {
      const keyword = 'KEY'; // Default keyword
      let keyIndex = 0;
      return input
        .split('')
        .map((char) => {
          const code = char.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            const shift = keyword.charCodeAt(keyIndex % keyword.length) - 65;
            keyIndex++;
            return String.fromCharCode(((code - 65 - shift + 26) % 26) + 65);
          } else if (code >= 97 && code <= 122) {
            const shift = keyword.charCodeAt(keyIndex % keyword.length) - 65;
            keyIndex++;
            return String.fromCharCode(((code - 97 - shift + 26) % 26) + 97);
          }
          return char;
        })
        .join('');
    },
  },
};

// Add new methods by extending Methods enum and methodImplementations
// Example:
// export enum Methods {
//   ...existing methods,
//   NewMethod = 'NewMethod',
// }
// methodImplementations[Methods.NewMethod] = {
//   encode: (input: string) => { ... },
//   decode: (input: string) => { ... },
// };