import { debounce } from './debounce.js';

describe('debounce', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.clearAllTimers();
        jest.useRealTimers();
    });

    test('delay', () => {
        const callback = jest.fn();
        const debouncedFn = debounce(callback, 1000);

        debouncedFn();

        expect(callback).not.toHaveBeenCalled();
        jest.advanceTimersByTime(500);
        expect(callback).not.toHaveBeenCalled();
        jest.advanceTimersByTime(500);
        expect(callback).toHaveBeenCalledTimes(1);
    });

    test('reset timer', () => {
        const callback = jest.fn();
        const debouncedFn = debounce(callback, 1000);

        debouncedFn();
        jest.advanceTimersByTime(500);

        debouncedFn();
        jest.advanceTimersByTime(500);

        expect(callback).not.toHaveBeenCalled();

        jest.advanceTimersByTime(500);
        expect(callback).toHaveBeenCalledTimes(1);
    });

    test('context', () => {
        const callback = jest.fn();
        const debouncedFn = debounce(callback, 500);

        const context = { name: 'test' };

        debouncedFn.call(context, 'hello', 'world');

        jest.advanceTimersByTime(500);

        expect(callback).toHaveBeenCalledWith('hello', 'world');
        expect(callback.mock.instances[0]).toBe(context);
    });
});