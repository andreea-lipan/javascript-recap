function handleTimeout() {
    console.log("Timeout occurred!");
}

const handleTimeout2 = ()  => {
    console.log("Timeout occurred with arrow function!");
}

setTimeout(handleTimeout, 2000); // will call handleTimeout after 2 seconds
setTimeout(handleTimeout2, 3000); // will call handleTimeout2 after 3 seconds

// we can also use an anonymous function directly in setTimeout
setTimeout(() => {
    console.log("Timeout occurred with anonymous function!");
}, 4000);


function greeter(greetFn) {
    greetFn();
}

greeter(() => console.log("Hello from the greeter!")); // will call the anonymous function passed as an argument to greeter