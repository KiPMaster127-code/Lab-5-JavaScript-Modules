
import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';


console.log('Add', add(5, 3));
console.log('Subtract', subtract(10, 4));
console.log('Multiply', multiply(4, 5));

console.log('Uppercase', toUpperCase('Hello, my name is BOB'));
console.log('Lowercase', toLowerCase('Hello, my name is BOB'));

console.log('Max', findMax([1, 2, 3, 4, 5]));
console.log('Reversed', reverseArray([1, 2, 3]));

addAndLogUpper(10, 20);


const numbers = [7, 12, 3, 9];
const max = findMax(numbers);
const result = multiply(max, 2);
const finalText = toUpperCase(result.toString());
console.log("Final Results", finalText);

