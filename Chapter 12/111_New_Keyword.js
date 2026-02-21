// new হলো JavaScript-এর একটা operator,
// যেটা constructor function বা class থেকে নতুন object তৈরি করতে ব্যবহার করা হয়।

function Person(name) {
  this.name = name;
}

const p1 = new Person("Ratul");
console.log(p1.name); // Ratul

// 🔍 Example (Step by Step)

function Car(model) {
  this.model = model;
}

const myCar = new Car("Tesla");
console.log(myCar.model); // Tesla


// Behind the scenes 👇

// Step 1
// let myCar = {}; 

// Step 2
// Object.setPrototypeOf(myCar, Car.prototype);

// Step 3
// Car.call(myCar, "Tesla");  // this.model = "Tesla"

// Step 4
// return myCar;
