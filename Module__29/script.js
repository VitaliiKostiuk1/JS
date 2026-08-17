// Напишіть такий JavaScript, щоб після натискання на кнопку button, елемент
// <div id="text"> зникав.

let hideBtn = document.querySelector(".button1");
let text = document.getElementById("text");

hideBtn.addEventListener("click", function () {
  text.style.display = "none";
});

// Напишіть такий код, щоб після натискання на кнопку, вона зникала.

let hiddenBtn = document.querySelector(".button2");

hiddenBtn.addEventListener("click", function () {
  hiddenBtn.style.display = "none";
});

// Створіть дерево, яке показує/приховує дочірні вузли при кліці

const toggler = document.querySelectorAll(".caret");


for (let i = 0; i < toggler.length; i++) {
  toggler[i].addEventListener("click", function () {
    
    const nestedList = this.parentElement.querySelector(".nested");

    
    if (nestedList) {
      nestedList.classList.toggle("active");
    }

    
    this.classList.toggle("caret-down");
  });
}
