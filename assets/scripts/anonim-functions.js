export default function() {
    console.log("Hello from the anonim function!");
}

// same as
export default () => {
    console.log("Hello from the anonim function!");
}

export default (param) => {
    console.log("Hello from the anonim function with param: " + param);
}

export default param => {
    console.log("Hello from the anonim function with param without parentheses: " + param);
}

export default () => console.log("no body");

// to return an object
export default () => ({ name: "John", age: 30 });

// this would be invalid
// export default () => { name: "John", age: 30 };
// SyntaxError. Js doesnt know that {} is an object literal,
// it thinks its the body of the function. To fix this we wrap it in parentheses.