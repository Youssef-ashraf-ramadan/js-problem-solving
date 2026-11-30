// Uncomment one challenge at a time, then open the browser console to run it.

/*
Challenge 1: Personalized Greeting
*/
/*
const name = prompt("What is your name?");
const age = Number(prompt("How old are you?"));
const birthYear = new Date().getFullYear() - age;
console.log(
  "Hello " + name + "! You are " + age + " years old and you were born around " + birthYear
);
*/

/*
Challenge 2: Currency Converter
*/
/*
const egp = Number(prompt("Enter amount in EGP:"));
console.log(
  egp +
    " EGP = $" +
    (egp / 47.22).toFixed(2) +
    " USD, €" +
    (egp / 54.35).toFixed(2) +
    " EUR, £" +
    (egp / 61.95).toFixed(2) +
    " GBP"
);
*/

/*
Challenge 3: Even or Odd Checker
*/
/*
const number = Number(prompt("Enter a number:"));
if (number % 2 === 0) {
  console.log(number + " is an even number");
} else {
  console.log(number + " is an odd number");
}
*/

/*
Challenge 4: Time of Day Greeting
*/
/*
const hour = 14;
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
} else {
  console.log("Invalid hour");
}
*/

/*
Challenge 5: Average Score Calculator
*/
/*
const score1 = Number(prompt("Enter the first score:"));
const score2 = Number(prompt("Enter the second score:"));
const score3 = Number(prompt("Enter the third score:"));
const average = (score1 + score2 + score3) / 3;
const status = average >= 50 ? "Pass" : "Fail";
console.log("Average: " + average.toFixed(2) + ", Status: " + status);
*/

/*
Challenge 6: Simple Calculator
*/
/*
const num1 = Number(prompt("Enter the first number:"));
const operator = prompt("Enter an operator (+, -, *, /):");
const num2 = Number(prompt("Enter the second number:"));
let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    if (num2 === 0) {
      console.log("Cannot divide by zero");
      break;
    }
    result = num1 / num2;
    break;
  default:
    console.log("Invalid operator");
}

if (result !== undefined) {
  console.log(num1 + " " + operator + " " + num2 + " = " + result);
}
*/

/*
Challenge 7: Multiplication Table
*/
/*
const number = Number(prompt("Enter a number:"));
let table = "";
for (let i = 1; i <= 10; i++) {
  table += number + " x " + i + " = " + number * i;
  if (i < 10) {
    table += "\n";
  }
}
console.log(table);
*/

/*
Challenge 8: Even Numbers Printer
*/
/*
for (let number = 2; number <= 10; number += 2) {
  console.log(number);
}
*/

/*
Challenge 9: Factorial Calculator
*/
/*
let factorial = 1;
for (let number = 5; number >= 1; number--) {
  factorial *= number;
}
console.log(factorial);
*/

/*
Challenge 10: Smallest Integer Finder
*/
/*
let n = 0;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/

/*
Challenge 11: Value Swapper
*/
/*
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/

/*
Challenge 12: Movie Access Checker
*/
/*
const age = Number(prompt("Enter your age:"));
const hasTicket = prompt("Do you have a ticket? (yes/no):")
  .trim()
  .toLowerCase() === "yes";
const accessGranted = age >= 18 || hasTicket;
console.log("Access granted: " + accessGranted);
*/

/*
Challenge 13: Largest Number Finder
*/
/*
const a = Number(prompt("Enter the first number:"));
const b = Number(prompt("Enter the second number:"));
const c = Number(prompt("Enter the third number:"));
let largest;

if (a > b) {
  if (a > c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b > c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log("Largest number is: " + largest);
*/

/*
Challenge 14: Salary Calculator
*/
/*
const hours = Number(prompt("Enter hours worked:"));
const rate = Number(prompt("Enter hourly rate:"));
let regularPay;
let overtimePay;

if (hours > 40) {
  regularPay = 40 * rate;
  overtimePay = (hours - 40) * rate * 1.5;
} else {
  regularPay = hours * rate;
  overtimePay = 0;
}

console.log(
  "Regular: $" +
    regularPay +
    ", Overtime: $" +
    overtimePay +
    ", Total: $" +
    (regularPay + overtimePay)
);
*/

/*
Challenge 15: BMI Calculator
*/
/*
const weight = Number(prompt("Enter your weight in kilograms:"));
const height = Number(prompt("Enter your height in meters:"));
const bmi = weight / (height * height);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/

/*
Challenge 16: Shopping Cart Total
*/
/*
const amount = Number(prompt("Enter the purchase amount:"));
const tax = amount * 0.1;
const discount = amount > 100 ? amount * 0.05 : 0;
const finalPrice = amount + tax - discount;
console.log(
  "Subtotal: $" +
    amount +
    ", Tax: $" +
    tax +
    ", Discount: $" +
    discount +
    ", Final: $" +
    finalPrice
);
*/

/*
Challenge 17: ATM Simulator
*/
/*
const operation = Number(prompt("Choose an operation (1: Balance, 2: Withdraw, 3: Deposit):"));
let currentBalance = Number(prompt("Enter the current balance:"));

switch (operation) {
  case 1:
    console.log("Your balance is: $" + currentBalance);
    break;
  case 2: {
    const amount = Number(prompt("Enter withdrawal amount:"));
    currentBalance -= amount;
    console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    break;
  }
  case 3: {
    const amount = Number(prompt("Enter deposit amount:"));
    currentBalance += amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;
  }
  default:
    console.log("Invalid operation");
}
*/

/*
Challenge 18: FizzBuzz
*/
/*
let output = "";
for (let number = 1; number <= 100; number++) {
  if (number % 3 === 0 && number % 5 === 0) {
    output += "FizzBuzz";
  } else if (number % 3 === 0) {
    output += "Fizz";
  } else if (number % 5 === 0) {
    output += "Buzz";
  } else {
    output += number;
  }

  if (number < 100) {
    output += " ";
  }
}
console.log(output);
*/

/*
Challenge 19: Star Pattern Printer
*/
/*
const rows = Number(prompt("Enter the number of rows:"));
let pattern = "";
for (let row = 1; row <= rows; row++) {
  for (let star = 1; star <= row; star++) {
    pattern += "*";
  }
  if (row < rows) {
    pattern += "\n";
  }
}
console.log(pattern);
*/

/*
Challenge 20: Sum of Digits
*/
/*
const digits = prompt("Enter a whole number:");
let sum = 0;
for (let i = 0; i < digits.length; i++) {
  sum += Number(digits[i]);
}
console.log("Sum of digits: " + sum);
*/
