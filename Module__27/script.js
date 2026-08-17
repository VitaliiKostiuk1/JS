// ----1----
// Створіть функцію-конструктор Calculator, який створює об’єкти з трьома
// методами:
// read() запитує два значення за допомогою prompt і запам’ятовує їх у
// властивостях об’єкта.
// sum() повертає суму цих властивостей.
// mul() повертає результат множення даних властивостей.

// function Calculator() {
//   this.read = function () {
//     this.a = +prompt("Введіть перше число");
//     this.b = +prompt("Введіть друге число");
//   };

//   this.sum = function () {
//     return this.a + this.b;
//   };

//   this.mul = function () {
//     return this.a * this.b;
//   };

//   this.start = function () {
//     let operation = +prompt(`Яку операцію ви бажаєте виконати?
//         1 - sum
//         2 - mul`);

//     if (operation === 1) {
//       this.read(); // Запитуємо числа
//       console.log("Результат додавання:", this.sum());
//     } else if (operation === 2) {
//       this.read();
//       console.log("Результат множення:", this.mul());
//     } else {
//       console.log("Вибрана невідома операція. Спробуйте ще раз.");
//     }
//   };
// }

// let calculator = new Calculator();

// calculator.start();
