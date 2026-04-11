export class User {
  constructor(name) {
    this.name = name;
  }

  askName() {
    var name = prompt("What's your name?");
    this.name = name;
    return this;
  };
  askAge() {
    var age = prompt("What's your age?");
    this.age = age;
    return this;
  };
  showAgeInConsole() {
    console.log(this.age);
    return this;
  };
  showNameInAlert() {
    alert(`Name: ${this.name}`);
    return this;
  };
}