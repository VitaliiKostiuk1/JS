// Якщо змінна більше нуля - виведіть true, менше - false
//Перевірте це на варіантах 1, 0, -3.

// const value = 0;
// if (value > 0) {
//   console.log("true");
// } else {
//     console.log("false")
// }

// Якщо змінна ="test" - виведіть true,
//Перевірте це на варіантах 'test' ,
// "qwerty"
// , true

// const value = "test";

// if (value === "test") {
//   console.log(true);
// } else {
//   console.log(false);
// }

// Якщо змінна більше 10 - відніміть 5,
//менше - додайте 5, результат виведіть в консоль
//Перевірте це на варіантах 1, 10, 13

// let value = Number(prompt("Введіть конкретне ціле число"));
// let a;
// if (value > 10) {
//   a = value - 5;
// } else {
//   a = value + 5;
// }
// console.log(`Bаша відповідь на це питання ${a}`);

//Зробіть сервіс який отримує число від 1 до 12
// виведіть місяць який дорівнює числу

// const num = Number(prompt("Введіть конкретне ціле число"));
// let a;
// switch (num) {
//   case 1: a= "Jan"; break;
//   case 2: a= "Feb"; break;
//   case 3: a= "Mar"; break;
//   case 4: a= "Apr"; break;
//   case 5: a= "May"; break;
//   case 6: a= "Jun"; break;
//   case 7: a= "Jul"; break;
//   case 8: a= "Aug"; break;
//   case 9: a= "Sep"; break;
//   case 10:a = "Oct"; break;
//   case 11:a = "Nov"; break;
//   case 12:a = "Dec"; break;
//   default:a = "Некоректне число (введіть від 1 до 12)";
// }
// console.log(a);

//Зробіть сервіс який отримує тризначне число
//Поверніть користувачу сумму цих чисел

// let value = prompt("Введіть конкретне трьохзначне ціле число");
// if (value !== null && value.length === 3 && !isNaN(value)) {
//   let num1 = Number(value[0]);
//   let num2 = Number(value[1]);
//   let num3 = Number(value[2]);
//   let sum = num1 + num2 + num3;
//   console.log(`sum of your num = ${sum}`);
// } else {
//   console.log("wrong");
// }
