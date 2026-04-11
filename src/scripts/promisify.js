export function promisify(func) {
    return function (...args) {
        return new Promise((resolve, reject) => {
            func(...args, (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            });
        });
    };
}