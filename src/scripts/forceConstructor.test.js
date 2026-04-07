import { ForceConstructor } from './forceConstructor.js';

describe('ForceConstructor', () => {
  test('with new', () => {
    const instance = new ForceConstructor('test');
    expect(instance).toBeInstanceOf(ForceConstructor);
    expect(instance.value).toBe('test');
  });

  test('without new', () => {
    const instance = ForceConstructor('auto');
    expect(instance).toBeInstanceOf(ForceConstructor);
    expect(instance.value).toBe('auto');
  });
});