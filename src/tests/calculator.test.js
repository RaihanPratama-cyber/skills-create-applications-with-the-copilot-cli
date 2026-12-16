const {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
} = require('../calculator');

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message + ': expected ' + expected + ', got ' + actual);
  }
  console.log('PASS: ' + message);
}

// Basic operations
assertEqual(addition(2, 3), 5, 'addition');
assertEqual(subtraction(5, 3), 2, 'subtraction');
assertEqual(multiplication(2, 3), 6, 'multiplication');
assertEqual(division(6, 3), 2, 'division');

// Additional operations: modulo, power, square root
assertEqual(modulo(10, 3), 1, 'modulo(10, 3)');
assertEqual(modulo(10, 2), 0, 'modulo(10, 2)');
assertEqual(power(2, 3), 8, 'power(2, 3)');
assertEqual(power(5, 2), 25, 'power(5, 2)');
assertEqual(squareRoot(9), 3, 'squareRoot(9)');
assertEqual(squareRoot(16), 4, 'squareRoot(16)');

console.log('All calculator tests passed, including modulo, power, and square root.');
