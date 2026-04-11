export function serialProcess(array, handler) {
    return new Promise((resolve, reject) => {
        const results = [];
        let currentIndex = 0;

        function processNext() {
            if (currentIndex >= array.length) {
                resolve(results);
                return;
            }

            const element = array[currentIndex];

            try {
                handler(element, currentIndex, array, (result) => {
                    results[currentIndex] = result;
                    currentIndex++;
                    processNext();
                });
            } catch (error) {
                reject(error);
            }
        }

        processNext();
    });
}