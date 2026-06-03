let text = 'Hello World!';

text = text.concat('Hello World!'); // this makes new string, it does not change the original string

console.log(text); // Hello World!Hello World!

// in arrays, we can change the content of the array, but we cannot change the reference to the array

let arr = [1, 2, 3];
arr.push(4); // this changes the content of the array, but it does not change the reference to the array
console.log(arr); // [1, 2, 3, 4]

// cant change contentnt in const array too
const arr2 = [1, 2, 3];
arr2.push(4);
console.log(arr2); // [1, 2, 3, 4]

// but we cannot change the reference to the array
// arr2 = [1, 2, 3, 4]; // this will throw an error because we cannot change the reference to the array