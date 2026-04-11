export function debounce(callback, time) {
    let timeout = null;
    return function (...args) {
        if (timeout) {
            clearTimeout(timeout);
        }

        timeout = setTimeout(() => {
            callback.apply(this, args);
        }, time);
    };
}