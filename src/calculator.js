// Basic calculator application
// Implements addition, subtraction, multiplication, division,
// modulo, exponentiation (power), and square root.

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

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed');
  }
  return a % b;
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

const exponentiation = power;

function squareRoot(a) {
  if (a < 0) {
    throw new Error('Square root of a negative number is not allowed');
  }
  return Math.sqrt(a);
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
    case 'modulo':
    case '%':
      return modulo(a, b);
    case 'power':
    case 'exponentiation':
    case '**':
      return power(a, b);
    case 'squareRoot':
    case 'square root':
    case 'sqrt':
      return squareRoot(a);
    default:
      throw new Error('Unknown operation: ' + operation);
  }
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  exponentiation,
  squareRoot,
  add,
  subtract,
  multiply,
  divide,
  calculate,
};
