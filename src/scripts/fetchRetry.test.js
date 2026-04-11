import { fetchRetry } from './fetchRetry.js';

describe('fetchRetry', () => {
    test('success', async () => {
        const mockResponse = { ok: true, status: 200 };
        global.fetch = jest.fn().mockResolvedValue(mockResponse);

        const result = await fetchRetry('https://api.com', 3, 100);

        expect(result).toBe(mockResponse);
        expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    test('succeed 2', async () => {
        const mockResponse = { ok: true, status: 200 };
        global.fetch = jest.fn()
            .mockRejectedValueOnce(new Error('Network error'))
            .mockResolvedValueOnce(mockResponse);

        const result = await fetchRetry('https://api.com', 2, 100);

        expect(result).toBe(mockResponse);
        expect(global.fetch).toHaveBeenCalledTimes(2);
    });

    test('failы', async () => {
        global.fetch = jest.fn().mockRejectedValue(new Error('Network error'));

        await expect(fetchRetry('https://api.com', 2, 100))
            .rejects
            .toThrow('Failed after 2 attempts: Network error');

        expect(global.fetch).toHaveBeenCalledTimes(2);
    });

    test('response status is not ok', async () => {
        const mockResponse = {
            ok: false,
            status: 404,
            statusText: 'Not Found'
        };
        global.fetch = jest.fn().mockResolvedValue(mockResponse);

        const promise = fetchRetry('https://api.com', 1, 1000);

        await expect(promise).rejects.toThrow('Response status: 404');
        expect(global.fetch).toHaveBeenCalledTimes(1);
    });
});