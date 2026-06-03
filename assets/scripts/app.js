
const password = prompt("gimme thy pass code");

if (password === "1234") {
    alert("Welcome to the secret club!");
} else {
    alert("Intruder detected! Access denied.");
}

const cats = ["Whiskers", "Fluffy", "Mittens", "Shadow", "Simba"];

for (const cat of cats) {
    console.log(`Meow! I am ${cat}.`);
}