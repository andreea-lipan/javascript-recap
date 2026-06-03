console.log("Yoooooo!");

function meow() {
    console.log("meoowww");
}

meow();

function bark(howManyTimes = 2) {
    for (let i = 0; i < howManyTimes; i++) {
        console.log("woof");
    }
}

bark(3);
bark(); // will use the default value of 2

function add(x, y) {
    return x + y;
}

let sum = add(5, 7);
console.log(sum); // 12
console.log(add(5, 0)); // 5
console.log(add(5)); // NaN, because y is undefined and 5 + undefined is not a number