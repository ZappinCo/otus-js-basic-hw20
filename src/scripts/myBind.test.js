import { myBind } from './myBind.js';

describe('myBind', () => {
  test('returns a function', () => {
    function fn() { }
    const bound = myBind.call(fn, {});
    expect(typeof bound).toBe('function');
  });

  test('calls original with context and arguments', () => {
    const context = { name: 'Alice' };
    function greet(greeting, punctuation) {
      return `${greeting} ${this.name}${punctuation}`;
    }
    const boundGreet = myBind.call(greet, context, 'Hello');
    const result = boundGreet('!');
    expect(result).toBe(`${['Hello']} Alice!`);
  });
});