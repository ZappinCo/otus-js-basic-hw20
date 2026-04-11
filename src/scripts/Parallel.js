export class Parallel {
    #maxJobs = 1;
    #currentJobs = 0;
    #jobsQueue = [];
    #results = [];
    #callback;
    #counter = 0;

    constructor(maxJobsCount) {
        if (maxJobsCount) {
            this.#maxJobs = maxJobsCount;
        }
    }

    job(fn) {
        if (typeof fn !== 'function') {
            throw new Error('must be a function');
        }
        this.#jobsQueue.push(fn);
        return this;
    }

    done(cb) {
        if (typeof cb !== 'function') {
            throw new Error('must be a function');
        }

        if (this.#jobsQueue.length === 0 && this.#currentJobs == 0) {
            setTimeout(() => this.#callback?.([]), 0);
            return;
        }

        this.#callback = cb;
        this.#checkQueue();
    }

    #checkQueue() {
        if (this.#jobsQueue.length == 0 && this.#currentJobs == 0) {
            console.log("alldone");
            this.#counter = 0;
            if (this.#callback)
                this.#callback(this.#results);
        }

        while (this.#currentJobs < this.#maxJobs && this.#jobsQueue.length > 0) {
            this.#startJob(this.#jobsQueue.shift(), this.#counter++);
        }
    }

    #startJob(fn, index) {
        this.#currentJobs++;
        fn((result) => {
            this.#results[index] = result;
            this.#currentJobs--;
            this.#checkQueue();
        });
    }
}