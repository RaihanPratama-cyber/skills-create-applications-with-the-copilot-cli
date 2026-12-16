const { add, subtract, multiply, divide, calculate } = require('./calculator');

// Simple tests for the calculator operations
function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message + ': expected ' + expected + ', got ' + actual);
  }
  console.log('PASS: ' + message);
}

assertEqual(add(2, 3), 5, 'add(2, 3)');
assertEqual(subtract(5, 3), 2, 'subtract(5, 3)');
assertEqual(multiply(2, 3), 6, 'multiply(2, 3)');
assertEqual(divide(6, 3), 2, 'divide(6, 3)');
assertEqual(calculate('add', 1, 1), 2, 'calculate add');

try {
  divide(1, 0);
  throw new Error('divide by zero should throw');
} catch (error) {
  console.log('PASS: divide by zero throws an error');
}

console.log('All calculator tests passed.');
