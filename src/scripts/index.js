// import { myBind } from "./myBind.js";
// import { User } from "./User.js";
// import { ForceConstructor } from "./forceConstructor.js";
// import { curry } from "./curry.js";
import { promisify } from "./promisify.js";
import { Parallel } from "./Parallel.js";
import { fetchRetry } from "./fetchRetry.js";
import { debounce } from "./debounce.js";
import { serialProcess } from "./serialProcess.js";

// function hw20() {
//   function greet(greeting, punctuation) {
//     return greeting + ", " + this.name + punctuation;
//   }

//   const person = { name: "Алиса" };
//   greet.myBind = myBind;
//   const greetAlice = greet.myBind(person, "Привет");

//   console.log(greetAlice("!"));

//   const u = new User();
//   u.askName().askAge().showAgeInConsole().showNameInAlert();

//   const noNew = ForceConstructor("test");
//   const withNew = new ForceConstructor("new test");

//   console.log('now new', noNew);
//   console.log('with new', withNew);

//   function sum2(x, y) {
//     return x + y;
//   }
//   function sum4(a, b, c, d) {
//     return a + b + c + d;
//   }

//   console.log(curry(sum2)(1)(2)); // 3
//   console.log(curry(sum4)(2)(3)(4)(5)); // 14
// }

function hw22() {
  function sum(a, b, cb) {
    setTimeout(() => {
      console.log("timeout");
      if (Math.random() < 0.5) {
        cb(null, a + b); // успех
      } else {
        cb("Ошибка"); // ошибка
      }
    }, 10);
  }

  // Преобразуем с помощью promisify
  const promisifiedSum = promisify(sum);

  promisifiedSum(2, 3)
    .then((result) => console.log(result)) // 5
    .catch((err) => console.log(err)); // "Ошибка"

  const runner = new Parallel(2);

  runner
    .job((done) => setTimeout(() => done("A"), 1000))
    .job((done) => setTimeout(() => done("B"), 500))
    .job((done) => setTimeout(() => done("C"), 300))
    .done((results) => {
      console.log(results); // ['A', 'B', 'C']
    });

  fetchRetry("https://dummyjson.com/products", 3, 1000)
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Ошибка после всех попыток:", error));

  let inputElement = document.createElement("input");
  document.body.appendChild(inputElement);
  function onInput(event) {
    console.log("Запрос к серверу:", event.target.value);
  }

  const debouncedOnInput = debounce(onInput, 500);

  inputElement.addEventListener("input", debouncedOnInput);


  serialProcess([1, 2, 3, 4, 5], (el, index, list, done) => {
    console.log(`${el} start`);
    setTimeout(() => {
      console.log(`${el} end`);
      done(el * el);
    }, el * 100);
  }).then((list) => console.log(list)); // [1, 4, 9, 16, 25]
};

hw22();