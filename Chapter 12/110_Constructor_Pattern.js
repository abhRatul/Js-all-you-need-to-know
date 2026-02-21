// 🧠 ধারণা (Concept)

// Constructor Pattern হলো একটি creational design pattern
// যেটা ব্যবহার করে আমরা object তৈরি করি constructor function বা class-এর মাধ্যমে।

// 👉 এই প্যাটার্নে আমরা:

// একটা blueprint (constructor) তৈরি করি

// তারপর new keyword ব্যবহার করে একাধিক object instance বানাই

// ⚙️ Basic Example (ES5 Constructor Function)

function Person(name, age) {
  this.name = name;
  this.age = age;

  this.sayHello = function () {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  };
}

const person1 = new Person("Ratul", 25);
const person2 = new Person("Tuhin", 28);

person1.sayHello(); // Hi, I'm Ratul and I'm 25 years old.
person2.sayHello(); // Hi, I'm Tuhin and I'm 28 years old.


// 🟢 এখানে Person হলো constructor function
// আর new Person() দিয়ে নতুন object তৈরি হচ্ছে।

// ⚡ কেন new দরকার?

// new keyword যা করে:

// একটি নতুন খালি object তৈরি করে

// ওই object-কে constructor function-এর মধ্যে this হিসেবে bind করে

// object-টিকে prototype-এর সাথে connect করে

// শেষে সেই object return করে

// 🧩 Prototype ব্যবহার করে Memory Optimization

// উপরের উদাহরণে sayHello() প্রতিটি instance-এর ভিতরে তৈরি হচ্ছে —
// অর্থাৎ প্রতিবার নতুন function memory-তে যাচ্ছে।
// এই সমস্যা সমাধান করতে আমরা prototype ব্যবহার করি 👇

function Person2(name, age) {
  this.name = name;
  this.age = age;
}

Person2.prototype.sayHello = function () {
  console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
};

const pperson1 = new Person2("Ratul", 25);
const pperson2 = new Person2("Tuhin", 28);

pperson1.sayHello();
pperson2.sayHello();

// ✅ এখন sayHello() একবারই memory তে থাকবে — সব object সেটি share করবে।


class Person3 {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }
}

const pppperson1 = new Person3("Ratul", 25);
pppperson1.sayHello(); // Hi, I'm Ratul and I'm 25 years old.


// 🧩 এখানে constructor() method-টা function version-এর মতোই কাজ করে।




// Code from video 

var Rectangle = function(width, height ){
  this.width = width;
  this.height = height;
  this.draw = function(){
    console.log('I am a Rectangle');
    console.log(this);
    this.printProperties()
  }
  this.printProperties = function(){
    console.log('My width is ' + this.width);
    console.log('My height:  is ' + this.height);
  }
}


var newrect_1 = new Rectangle(133333, 899999);
newrect_1.draw()



console.log('--------------------------------------------------------Second Time---------------------------------------');

// Contstructor Patter SOb somoy Capital word diye suru korte hobe
// Ar properties and method er age this add korte hobe
// constructor call korar somoy age new keyword diye nite hobe, nahole this kaj korbe na 
// ekhane kono return funciton nei


var Construtor = function(width, height){
  this.width = width
  this.height = height

  this.print = function(){
    console.log('I am constructor Pattern');
    this.printProperties()
  }

  this.printProperties = function(){
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}

var constructorRect = new Construtor(340,670)

constructorRect.print()