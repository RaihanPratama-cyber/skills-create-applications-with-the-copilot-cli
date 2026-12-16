// Basic calculator application

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

function calculate(operation, a, b) {
  switch (operation) {
    case 'add':
    case '+':
      return add(a, b);
    case 'subtract':
    case '-':
      return subtract(a, b);
    case 'multiply':
    case '*':
      return multiply(a, b);
    case 'divide':
    case '/':
      return divide(a, b);
    default:
      throw new Error('Unknown operation: ' + operation);
  }
}

if (require.main === module) {
  const operation = process.argv[2];
  const a = process.argv[3];
  const b = process.argv[4];
  if (!operation || a === undefined || b === undefined) {
    console.log('Usage: node calculator.js <add|subtract|multiply|divide> <a> <b>');
  } else {
    console.log(calculate(operation, Number(a), Number(b)));
  }
}

module.exports = { add, subtract, multiply, divide, calculate };
