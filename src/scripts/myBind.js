export function myBind(obj, arg) {
  const func = this;
  return function (temp) {
    return func.apply(obj, [arg, temp]);
  };
}