import { promisify } from './promisify';

describe('promisify', () => {
    test('succees', async () => {
        const sum = (a, b, cb) => {
            setTimeout(() => cb(null, a + b), 10);
        };
        const promisifiedSum = promisify(sum);

        const result = await promisifiedSum(2, 3);
        expect(result).toBe(5);
    });

    test('fail', async () => {
        const divide = (a, b, cb) => {
            setTimeout(() => {
                if (b === 0) {
                    cb("fail", null);
                } else {
                    cb(null, a / b);
                }
            }, 10);
        };
        const promisifiedDivide = promisify(divide);

        await expect(promisifiedDivide(10, 0)).rejects.toBe("fail");
    });
});