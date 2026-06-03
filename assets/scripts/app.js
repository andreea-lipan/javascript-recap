console.log("Yoooooo!");

const cats = ["Mittens", "Whiskers", "Fluffy"];

cats.forEach((cat) => {
  console.log(cat);
});

console.log(cats[0]); // Output: "Mittens"

console.log("All cats:");
console.log(cats);

const indexWiskers = cats.findIndex((cevaItem) => {
    return cevaItem === "Whiskers";
})

console.log("Index of Whiskers:", indexWiskers); // Output: 1

// shorter version
const indexFluffy = cats.findIndex((cevaItem) => cevaItem === "Fluffy");
console.log("Index of Fluffy:", indexFluffy); // Output: 2

// Using find instead of findIndex to get the item directly
const foundCat = cats.find((cevaItem) => cevaItem === "Mittens");
console.log("Found cat:", foundCat); // Output: "Mittens"

// MAPs

const uppercaseCats = cats.map((cat) => {
    console.log("Cat name:", cat);
    return cat.toUpperCase();
});
console.log("Uppercase cats array:", uppercaseCats); // Output: ["MITTENS", "WHISKERS", "FLUFFY"]


const newCats = cats.map((cat) => cat + " is a cat!");
console.log("New cats array:", newCats); // Output: ["Mittens is a cat!", "Whiskers is a cat!", "Fluffy is a cat!"]

const catObjects = cats.map((cat) => ({name: cat, size: "medium"}));
console.log("Cat objects array:", catObjects);
// Output: [{name: "Mittens", size: "medium"}, {name: "Whiskers", size: "medium"}, {name: "Fluffy", size: "medium"}]