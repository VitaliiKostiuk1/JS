// --1--
// 1) написати об*єкт студента який буде виводити ім*я, спеціальнісь, середній
// бал і кількість пропущених занять
// 2) написати метод який буде виводити цю інформацію
// 3) написати три варіанти студентів
// 4) прикріпити знначення за допомогою call apply bind

// const student = {
//   name: "Ivan",
//   speciality: "developer",
//   averagescore: "180",
//   mised: "13",
//   showInfo: function () {
//     console.log(
//       `Name: ${this.name}, Speciality: ${this.speciality}, Average score: ${this.averagescore}, Missed classes: ${this.mised}`,
//     );
//   },
// };

// const Ann = {
//   name: "Ann",
//   speciality: "developer",
//   averagescore: "178",
//   mised: "8",
// };

// const Vlad = {
//   name: "Vlad",
//   speciality: "marketing",
//   averagescore: "169",
//   mised: "10",
// };

// const Serii = {
//   name: "Serii",
//   speciality: "marketing",
//   averagescore: "190",
//   mised: "17",
// };

// student.showInfo();
// student.showInfo.bind(Ann)();
// student.showInfo.apply(Vlad);
// student.showInfo.call(Serii);

// --2--
// Написати дві кнопки і закріпити на них функції
// при натисканні на кнопку html - має видати коротке визначення що це таке
// при натисканні на кнопку css - має видати коротке визначення що це таке

// const html = {
//   info: "HTML — це каркас вебсторінки (текст, картинки, кнопки)",
// };

// const css = {
//   info: "CSS — це її стиль (кольори, шрифти, краса)",
// };

// function info() {
//   console.log("Коротка інформація про мову: ", this.info);
// }

// document.querySelector('.html').addEventListener("click", info.bind(html));
// document.querySelector('.css').addEventListener("click", info.bind(css));

// --3--
// Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість товару
// функція має повертати назву товару і вартість
// перевірити на варіантах:
// 1) banana 30, 4,5
// 2) cherry 58, 1,3
// 3) jrange 89. 3,4

// function shop(name, price, weight) {
//   const totalPrice = price * weight;
//   return `Товар: ${name}, загальна вартість: ${totalPrice} грн`;
// }

// console.log(shop("banana", 30, 4.5));
// console.log(shop("cherry", 58, 1.3));
// console.log(shop("jrange", 89, 3.4));
