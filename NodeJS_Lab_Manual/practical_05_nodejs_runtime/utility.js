// utility.js — CommonJS module exporting reusable functions

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function greet(name) {
  return `Hello, ${name}! Welcome to Node.js.`;
}

module.exports = { add, subtract, multiply, greet };
