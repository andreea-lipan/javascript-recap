// Splice

const rainbow = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']

// remove 2 items starting at index 3 and add "purple" and "pink" in their place
rainbow.splice(3, 2, 'purple', 'pink');

console.log(rainbow);
// Output: ['red', 'orange', 'yellow', 'purple', 'pink', 'indigo', 'violet']

// remove 1 item at index 5 and add "cyan" in its place
rainbow.splice(5, 1, 'cyan');

console.log(rainbow);
// Output: ['red', 'orange', 'yellow', 'purple', 'pink', 'cyan', 'violet']

// only add elements
rainbow.splice(7, 0, 'magenta', 'black');

console.log(rainbow);
// Output: ['red', 'orange', 'yellow', 'purple', 'pink', 'cyan', 'violet', 'magenta', 'black']

// only remove elements
rainbow.splice(1, 2);

console.log(rainbow);
// Output: ['red', 'purple', 'pink', 'cyan', 'violet', 'magenta', 'black']