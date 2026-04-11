import { curry } from './curry.js';

describe('curry', () => {
  test('2 arguments', () => {
    const sum = (a, b) => a + b;
    const curried = curry(sum);
    expect(curried(1)(2)).toBe(3);
  });

  test('works with functions of 0 arguments', () => {
    const greet = () => 'hello';
    const curried = curry(greet);
    expect(curried()).toBe('hello');
  });

  test('works with functions of 1 argument', () => {
    const reurning = x => x;
    const curried = curry(reurning);
    expect(curried(5)).toBe(5);
    expect(curried(-5, 10)).toBe(-5);
  });
});