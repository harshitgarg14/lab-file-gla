// main.js — Import and use utility module

const { add, subtract, multiply, greet } = require('./utility');

console.log("=== Node.js Runtime Demo ===");
console.log("Node.js Version:", process.version);
console.log("Platform:", process.platform);
console.log();

console.log("add(10, 5)       =", add(10, 5));
console.log("subtract(10, 5)  =", subtract(10, 5));
console.log("multiply(10, 5)  =", multiply(10, 5));
console.log(greet("Arjun"));
