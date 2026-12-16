// Basic calculator application
// Implements addition, subtraction, multiplication, and division.

function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

const add = addition;
const subtract = subtraction;
const multiply = multiplication;
const divide = division;

function calculate(operation, a, b) {
  switch (operation) {
    case 'addition':
    case 'add':
    case '+':
      return addition(a, b);
    case 'subtraction':
    case 'subtract':
    case '-':
      return subtraction(a, b);
    case 'multiplication':
    case 'multiply':
    case '*':
      return multiplication(a, b);
    case 'division':
    case 'divide':
    case '/':
      return division(a, b);
    default:
      throw new Error('Unknown operation: ' + operation);
  }
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  add,
  subtract,
  multiply,
  divide,
  calculate,
};
