const cats = ["Mittens", "Whiskers", "Fluffy"];

const dogs = ["Rover", "Spot", "Fido"];

const pets = [...cats, ...dogs];
// the ... pull out all the items from the cats and dogs arrays and put them into the pets array

// if we dont use them we get this
const petsWithoutSpread = [cats, dogs];

console.log("Pets with spread operator:", pets);
// Output: ["Mittens", "Whiskers", "Fluffy", "Rover", "Spot", "Fido"]

console.log("Pets without spread operator:", petsWithoutSpread);
// Output: [["Mittens", "Whiskers", "Fluffy"], ["Rover", "Spot", "Fido"]]

// We can also use the spread operator to copy arrays
const moreCats = [...cats];
console.log("More cats:", moreCats); // Output: ["Mittens", "Whiskers", "Fluffy"]

// And to copy objects
const cat = {
    name: "Mittens",
    age: 3,
    color: "gray"
};

const catCopy = {...cat};
console.log("Cat copy:", catCopy); // Output: {name: "Mittens", age: 3, color: "gray"}

// We can also use the spread operator to merge objects
const additionalInfo = {
    breed: "Siamese",
    owner: "Alice"
};

const mergedCat = {...cat, ...additionalInfo};
console.log("Merged cat:", mergedCat);
// Output: {name: "Mittens", age: 3, color: "gray", breed: "Siamese", owner: "Alice"}

const extraCat1 = {
    size: "smol",
    ...cat
}

const extraCat2 = {
    ...cat,
    size: "smol"
}

console.log("Extra cat:", extraCat1);
// Output: {size: "smol", name: "Mittens", age: 3, color: "gray"}
console.log("Extra cat:", extraCat2);
// Output: {name: "Mittens", age: 3, color: "gray", size: "smol"}
