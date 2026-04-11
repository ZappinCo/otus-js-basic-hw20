export function curry(func) {
  return function multyiply(...arg) {
    if (arg.length >= func.length) {
      return func(...arg);
    } else {
      return function (nextArg) {
        return multyiply(...arg, nextArg);
      };
    }
  };
}