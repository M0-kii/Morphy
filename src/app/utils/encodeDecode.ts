import { Methods, methodImplementations } from './methods';

export { Methods };

export function encode(method: Methods, input: string): string {
  if (!input) throw new Error('Input cannot be empty');
  return methodImplementations[method].encode(input);
}

export function decode(method: Methods, input: string): string {
  if (!input) throw new Error('Input cannot be empty');
  return methodImplementations[method].decode(input);
}