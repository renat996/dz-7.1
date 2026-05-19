
class Animal {
    #name;
    constructor(name, species, age, sound) {
        this.#name = name;
        this.species = species;
        this.age = age;
        this.sound = sound;
    }          
    voice() { 
        console.log(`${this.#name} says: ${this.sound}`);
}
celedgod () {
    this.age += 1;
    console.log(`${this.#name} is now ${this.age} years old.`);
}
}
class dog extends Animal {
    constructor(name, age) {
        super( name, "Dog", age, "Woof!" );
    }
}
class cat extends Animal {
    constructor(name, age) {
        super( name, "Cat", age, "Meow!" );
    }
}
const animal1 = new dog("salis", 5, "Woof!");
const animal2 = new Animal("Whiskers", "Cat", 3, "Meow!");
const animal3 = new Animal("Thumper", "Rabbit", 2, "Squeak!");
animal1.voice();
animal2.voice();
animal3.voice();

animal1.celedgod();
animal2.celedgod();
animal3.celedgod();

console.log(animal1);
console.log(animal2);
console.log(animal3);
