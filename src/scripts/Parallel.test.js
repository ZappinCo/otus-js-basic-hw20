import { Parallel } from './Parallel.js';

describe('Parallel', () => {
    beforeEach(() => {
        jest.useRealTimers();
    });

    test('chaining', () => {
        const runner = new Parallel();
        const result = runner.job((done) => done());
        expect(result).toBe(runner);
    });

    test('is not a function', () => {
        const runner = new Parallel();
        expect(() => runner.job('not a function')).toThrow('must be a function');
        expect(() => runner.job(123)).toThrow('must be a function');
        expect(() => runner.job(null)).toThrow('must be a function');
        expect(() => runner.job(undefined)).toThrow('must be a function');
        expect(() => runner.done(undefined)).toThrow('must be a function');
    });

    test('multiple jobs', () => {
        const runner = new Parallel(3);
        runner.job((done) => done(1));
        runner.job((done) => done(2));
        runner.job((done) => done(3));
        expect(runner).toBeInstanceOf(Parallel);
    });


    test('async when no jobs', () => {
        const runner = new Parallel();
        let called = false;

        runner.done((results) => {
            called = true;
            expect(results).toEqual([]);
        });

        expect(called).toBe(false);
    });

    test('single job', async () => {
        const runner = new Parallel();

        runner.job((done) => {
            setTimeout(() => done('result'), 100);
        });

        const results = await new Promise((resolve) => {
            runner.done(resolve);
        });

        expect(results).toEqual(['result']);
    });

});