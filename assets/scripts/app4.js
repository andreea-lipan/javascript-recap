// Reduce

const numbers = [1, 2, 3, 4, 5];

// accumulator - the value that we are building up as we go through the array
// currentValue - the current item in the array that we are processing
const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0); // 0 is the initial value of the accumulator

console.log("Sum of numbers:", sum); // Output: 15

// We can also use reduce to find the maximum number in an array
const max = numbers.reduce((maxSoFar, currentValue) => {
    return currentValue > maxSoFar ? currentValue : maxSoFar;
}, -Infinity); // -Infinity is the initial value so any number will be greater than it

console.log("Maximum number:", max); // Output: 5

// And to count the occurrences of each number in an array
const occurrences = numbers.reduce((countMap, currentValue) => {
    countMap[currentValue] = (countMap[currentValue] || 0) + 1;
    return countMap;
}, {}); // {} is the initial value, an empty object

console.log("Occurrences of numbers:", occurrences); // Output: {1: 1, 2: 1, 3: 1, 4: 1, 5: 1}

const cats = [{name: "Mittens", age: 3}, {name: "Whiskers", age: 5}, {name: "Fluffy", age: 2}];

// We can use reduce to calculate the average age of the cats
const initialValue = {totalAge: 0, count: 0};
const totalAge = cats.reduce((accumulator, currentValue) => {
    return {totalAge: accumulator.totalAge + currentValue.age, count: accumulator.count + 1};
}, initialValue)
const averageAge = totalAge.totalAge / cats.length;

console.log("Average age of cats:", averageAge); // Output: 3.3333333333333335