//Define a class Car that extends Vehicle and overrides a method.

class Vehicle {
    constructor(name,milage){
        this.Name = name;
        this.Milage = milage;
    }
    start(){
        console.log("Car is start")
    }
    stop(){
        console.log("Car is stop")
    }
}

class Car extends Vehicle {
    constructor(name,milage){
        super(name,milage)
    }
    color = "red";
    autodrive = true;
    airFilter = true;
}

let Fortuner = new Car("Fortuner", 10);
console.log(Fortuner)
Fortuner.start()