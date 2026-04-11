import { serialProcess } from './serialProcess.js';

describe('serialProcess', () => {
    test('order', async () => {
        const order = [];
        const array = [1, 2, 3];

        const results = await serialProcess(array, (el, index, list, cb) => {
            order.push(`start ${el}`);
            setTimeout(() => {
                order.push(`end ${el}`);
                cb(el * 2);
            }, 50);
        });

        expect(order).toEqual([
            'start 1', 'end 1',
            'start 2', 'end 2',
            'start 3', 'end 3'
        ]);
        expect(results).toEqual([2, 4, 6]);
    });

    test('empty', async () => {
        const results = await serialProcess([], (el, index, list, cb) => {
            cb(el);
        });

        expect(results).toEqual([]);
    });

    test('reject promise', async () => {
        const array = [1, 2, 3];

        await expect(serialProcess(array, (el, index, list, cb) => {
            if (el === 2) {
                throw new Error('Processing error');
            }
            cb(el);
        })).rejects.toThrow('Processing error');
    });
});