// GREETING APP

const greetBtn = document.getElementById("greetBtn");
const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

greetBtn.addEventListener("click", function () {
  greeting.textContent = "Hello" + " " + nameInput.value;
});

//simple caLculator

const addBtn = document.getElementById("addBtn");
const showResult = document.getElementById("result");

addBtn.addEventListener("click", function () {
  const number1 = document.getElementById("num1").value;
  const number2 = document.getElementById("num2").value;

  showResult.textContent = "Result is" + " " + (number1 + number2);
});

// EVEN AND ODD NUMBER CHECKER
const checkBtn = document.getElementById("checkBtn");
const checkResult = document.getElementById("checkResult");

checkBtn.addEventListener("click", function () {
  const number = Number(document.getElementById("checkNumber").value);

  if (number % 2 === 0) {
    checkResult.textContent = "Even Number";
  } else {
    checkResult.textContent = "Odd Number";
  }
});

// CHARACTER COUNTER

const textArea = document.getElementById("textArea");
const characterCount = document.getElementById("charCount");

textArea.addEventListener("input", function () {
  characterCount.textContent = textArea.value.length;
});

// RANDOM BACKGROUND CHECKER
const colorBtn = document.getElementById("colorBtn");

colorBtn.addEventListener("click", function () {
  const randomColr = "#" + Math.floor(Math.random() * 16777215).toString(16);

  document.body.style.backgroundColor = randomColr;
});

// PASSWORD TOGGLE
const password = document.getElementById("password");
const showBtn = document.getElementById("showBtn");

showBtn.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    showBtn.textContent = "Hide";
  } else {
    password.type = "password";
    showBtn.textContent = "show";
  }
});

// TOGGLE THEME
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
