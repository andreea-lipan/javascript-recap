// Destructuring assignment

const [yellow, red] = ["yellow", "red"];

console.log(yellow);

const cat = {
    name: "Mittens",
    age: 3,
    color: "gray"
};

const {name, age: a} = cat; // names must correspond to the property names in the object
// or you can rename it

console.log(name);
console.log(a);

// function destructuring

class Pet {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    myNameIs () {
        console.log("My name is " + this.name);
    }
}

function getInfo(pet) {
    console.log(pet.name);
    console.log(pet.age);
}

// OR we can destructure the parameter directly in the function signature

function getInfoDestructured({name, age}) {
    console.log(name);
    console.log(age);
}

const myPet = new Pet("Fluffy", 5);

// they show the same thing but one function is more readable and concise because of destructuring
getInfo(myPet);
getInfoDestructured(myPet);

