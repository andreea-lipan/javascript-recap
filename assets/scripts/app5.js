// Slice

const cats = ["Mittens", "Whiskers", "Fluffy", "Garfield", "Felix"];

const someCats = cats.slice(1, 4); // start index is inclusive, end index is exclusive
console.log("Some cats:", someCats); // Output: ["Whiskers", "Fluffy", "Garfield"]

const lastTwoCats = cats.slice(-2); // negative index counts from the end of the array
console.log("Last two cats:", lastTwoCats); // Output: ["Garfield", "Felix"]

const allCatsCopy = cats.slice(); // creates a shallow copy of the entire array
console.log("All cats copy:", allCatsCopy); // Output: ["Mittens", "Whiskers", "Fluffy", "Garfield", "Felix"]

allCatsCopy.sort(); // this will sort the copy but not the original array
console.log("Sorted cats copy:", allCatsCopy);
console.log("Original cats array after sorting copy:", cats); // Output: ["Mittens", "Whiskers", "Fluffy", "Garfield", "Felix"]

allCatsCopy[0] = "Changed Cat";
console.log("Modified cats copy:", allCatsCopy);
console.log("Original cats array after modifying copy:", cats); // Output: ["Mittens", "Whiskers", "Fluffy", "Garfield", "Felix"]

// These didnt change because strings but with objects:

const catObjects = cats.map((cat) => ({name: cat, size: "medium"}));
const catObjectsCopy = catObjects.slice();

catObjectsCopy[0].name = "Changed Cat Object";
console.log("Modified cat objects copy:", catObjectsCopy);
console.log("Original cat objects array after modifying copy:", catObjects);
// Output: [{name: "Changed Cat Object", size: "medium"}, {name: "Whiskers", size: "medium"}, {name: "Fluffy", size: "medium"}, {name: "Garfield", size: "medium"}, {name: "Felix", size: "medium"}]
// The original cat objects array was modified because the slice method creates a shallow copy of the array,
// which means that it copies the references to the objects, not the objects themselves.
// So both catObjects and catObjectsCopy point to the same objects in memory.