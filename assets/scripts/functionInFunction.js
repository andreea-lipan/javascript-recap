function init() {
    function meow() {
        console.log("meoowww");
    }

    meow();
}

init(); // will call the init function, which in turn calls the meow function

// meow(); // Uncaught ReferenceError: meow is not defined, because meow is only defined inside the init function and cannot be accessed outside of it