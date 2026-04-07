import { myBind } from "./myBind.js";
import { User } from "./User.js";
import { ForceConstructor } from "./forceConstructor.js";
import { curry } from "./curry.js";

function greet(greeting, punctuation) {
  return greeting + ", " + this.name + punctuation;
}

const person = { name: "Алиса" };
greet.myBind = myBind;
const greetAlice = greet.myBind(person, "Привет");

console.log(greetAlice("!"));

const u = new User();
u.askName().askAge().showAgeInConsole().showNameInAlert();

const noNew = ForceConstructor("test");
const withNew = new ForceConstructor("new test");

console.log('now new', noNew);
console.log('with new', withNew);

function sum2(x, y) {
  return x + y;
}
function sum4(a, b, c, d) {
  return a + b + c + d;
}

console.log(curry(sum2)(1)(2)); // 3
console.log(curry(sum4)(2)(3)(4)(5)); // 14