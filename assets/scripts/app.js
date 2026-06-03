console.log("Yoooooo!");

const cat = {
    name: "Cleo",
    size: "small",
    meow() {
        console.log("Meow!");
    },
    myNameIs () {
        console.log(`My name is ${this.name}`);
    }
}

console.log(cat.size); // small
console.log(cat); // { name: 'Cleo', size: 'small' }

cat.meow();
cat.myNameIs();


class Pet {
    constructor(name, size) {
        this.name = name;
        this.size = size;
    }

    speak() {
        console.log("Meow!");
    }
}

const myPet = new Pet("Cleo", "small");
console.log(myPet); // Pet { name: 'Cleo', size: 'small' }
myPet.speak(); // Meow!