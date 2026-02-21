// The Factory Pattern in JavaScript is one of the most popular creational design patterns — it helps you create objects without specifying the exact class or constructor that will be instantiated.

// A Factory Function is simply a function that returns an object.
// It allows you to create multiple similar objects easily, without using classes or new.

// Basic Example

function createUser(name, role) {
  return {
    name,
    role,
    describe() {
      console.log(`${this.name} works as a ${this.role}.`);
    },
  };
}

const user1 = createUser("Ratul", "Shopify Developer");
const user2 = createUser("Tuhin", "Vue.js Developer");

user1.describe(); // Ratul works as a Shopify Developer.
user2.describe(); // Tuhin works as a Vue.js Developer.


// 🏭 Real Factory Pattern Example

function vehicleFactory(type) {
  if (type === "car") {
    return {
      wheels: 4,
      start() {
        console.log("Car engine started 🚗");
      },
    };
  }

  if (type === "bike") {
    return {
      wheels: 2,
      start() {
        console.log("Bike engine started 🏍️");
      },
    };
  }

  return null;
}

// Usage
const car = vehicleFactory("car");
const bike = vehicleFactory("bike");

car.start(); // Car engine started 🚗
bike.start(); // Bike engine started 🏍️




// 🔄 Advanced Example (Using Classes)

class Car {
  start() {
    console.log("Car engine started 🚗");
  }
}

class Bike {
  start() {
    console.log("Bike engine started 🏍️");
  }
}

class VehicleFactory {
  static createVehicle(type) {
    switch (type) {
      case "car":
        return new Car();
      case "bike":
        return new Bike();
      default:
        throw new Error("Invalid vehicle type");
    }
  }
}

const myCar = VehicleFactory.createVehicle("car");
myCar.start(); // Car engine started 🚗




// VIDEO EXAMPLE

var createRect = function (width, height){
  return{
    width: width,
    height: height,

    draw: function(){
      console.log('I am a rectangle');
      console.log(this);
      this.printProperties();
    },
    printProperties: function(){
      console.log('My width is ' + this.width);
      console.log('My height is ' + this.height);
      
    }
  }
}

console.log(createRect(10,20));

var rect1 = createRect(333,777);
rect1.draw()
var rect2 = createRect(888,111);
rect2.draw()


console.log('--------------------------------------------------------Second Time---------------------------------------');

// Factory pattern hosse emon ekta function jeta object return korbe 

var secondCreateRect = function(width, height){
  return {
    width: width,
    height: height,

    print: function(){
      console.log(' I am second create rect');
      this.printProperties()
    },

    printProperties: function(){
      console.log('My width is ' + this.width);
      console.log('My height is ' + this.height);
    }
  }
}

var secondRect1 = secondCreateRect(201, 301);
secondRect1.print()


var secondRect2 = secondCreateRect(701,906);
secondRect2.printProperties()