const firstNumber = 10;
const secondNumber = 20;
const sum = firstNumber + secondNumber;

function calculateRectangleArea(length, width) {
  const area = length * width;
  return area;
}

function generateRandomNumber(max = 100) {
  return Math.floor(Math.random() * max);
}

class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

function calculateFactorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}

const randomNumer = 7;
const someNumber = 5;

function sumArray(arr) {
  return arr.reduce((acc, cur) => acc + cur, 0);
}

function multiplyNumber(number, amount) {
  return number * amount;
}
