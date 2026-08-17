// class Abonement {
//   constructor(info) {
//     this.name = info.name;
//     this.tel = info.tel;
//   }

//   set abonementInfo(newInfo) {
//     const infoRow = newInfo.split(" ");
//     this.name = infoRow[0];
//     this.tel = infoRow[1];
//   }

//   get abonementInfo() {
//     return `Имя: ${this.name}, Телефон: ${this.tel}`;
//   }
// }

// const user1 = new Abonement({
//   name: "ivan",
//   tel: "123456789",
// });

// const user2 = new Abonement({
//   name: "ann",
//   tel: "123456789",
// });

// const user3 = new Abonement({
//   name: "Kriss",
//   tel: "123456789",
// });

// console.log(user1.abonementInfo);
// console.log(user2.abonementInfo);
// console.log(user3.abonementInfo);

// user3.abonementInfo = "Alex 000-000-000";
// console.log("После изменения:");
// console.log(user3.abonementInfo);

// --------------------More Practice----------------------------\\

// class Worker {
//   constructor(name, dailyRate) {
//     this.name = name;
//     this.dailyRate = dailyRate;
//   }

//   work(days) {
//     return `${this.name} заработал [${this.dailyRate * days}] долларов"`;
//   }
// }

// const user = new Worker("Kriss", 20);

// console.log(user.work(999));

// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }

//   get area() {
//     return this.width * this.height;
//   }
// }

// const rect = new Rectangle(4, 50);

// console.log(rect.area);

// ---------------------------------------------------------------------

// class BankAccount {
//   constructor(owner, balance = 0) {
//     this.owner = owner;
//     this.balance = balance;
//   }

//   get balance() {
//     return this._balanse;
//   }

//   set balance(summ) {
//     if (summ < 0) {
//       console.log("Нельзя установить отрицательный баланс!");
//       return;
//     }
//     this._balanse = summ;
//   }
// }

// const user = new BankAccount("ivan", 0);
// console.log(user.balance);

// ---------------------------------------------------------------------

// class Transport {
//   constructor(name, speed) {
//     this.name = name;
//     this.speed = speed;
//   }

//   move() {
//     return `${this.name} двигается со скоростью ${this.speed} км/ч`;
//   }
// }

// class Car extends Transport {
//   constructor(name, speed, fuelType) {
//     super(name, speed);

//     this.fuelType = fuelType;
//   }

//   honk() {
//     return `${this.name} сигналит: Би-би!`;
//   }
// }

// const car = new Car("BMW", 150, "бензин");

// console.log(car.move());

// console.log(car.honk());

// ---------------------------------------------------------------------
