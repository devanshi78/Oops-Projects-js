// 1. Method Overriding (Run-time Polymorphism)

class Animal{
    speak(){
        console.log("This animal makes a sound.");
    }
}

class Dog extends Animal{
    speak(){
        console.log("The Dog barks.");
    }
}

class Cat extends Animal{
    speak(){
        console.log("The Cat meows.");
    }
}

let animals = [new Animal(), new Dog(), new Cat()];

animals.forEach(animals => {
    animals.speak();
})