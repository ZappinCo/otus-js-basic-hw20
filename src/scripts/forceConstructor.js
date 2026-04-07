export function ForceConstructor(value) {
  if (!new.target) {
    return new ForceConstructor(value);
  }
  this.value = value;
}