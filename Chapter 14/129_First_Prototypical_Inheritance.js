// function Sqaure(width){
//   this.width = width
// }

// function Shape(){

// }


// Shape.prototype = {
//   common: function(){
//     console.log('Common');
//   }
// }



 
// Sqaure.prototype =  Object.create(Shape.prototype)


// // Sqaure.prototype = {
// //   draw: function(){
// //     console.log('Draw');
// //   },
// //   // common: function(){
// //   //   console.log('Common');
// //   // }
// // }


// Sqaure.prototype.draw = function(){
//   console.log('Draw');
  
// }


// var shape = new Shape()
// // shape > Shape > Object


// var sqr = new Sqaure(45);
// // sqr > Square > object



// // We want Sqr > Square > Shape > Object 
// // With the help of line no 19 we acheive our goal
// console.log(sqr);




// Document 

// 🧠 Prototypical Inheritance (in JavaScript) 

// JavaScript-এ Prototypical Inheritance মানে হলো: একটা object অন্য object-এর property ও method উত্তরাধিকারসূত্রে (inherit) পেতে পারে।

// 🔹 1️⃣ Basic Idea
// JavaScript এ প্রতিটা object-এর একটা hidden link থাকে তার prototype object-এর সাথে, যাকে বলে 👉 [[Prototype]] (বা __proto__ property)।

// এই লিঙ্কের মাধ্যমেই inheritance কাজ করে।

// Parent object
var shape = {
  draw: function() {
    console.log("Drawing...");
  }
};

// Child object
var square = Object.create(shape);
square.area = function() {
  console.log("Area of square");
};

square.draw(); // Inherited from shape
square.area(); // From square itself


// ✅ এখানে square object shape object থেকে draw() method পেয়েছে। কারণ আমরা Object.create(shape) ব্যবহার করেছি।

// 🔹 3️⃣ Constructor Function দিয়ে Inheritance

function Shape() {}

Shape.prototype.draw = function() {
  console.log("Drawing...");
};

function Square() {}

Square.prototype = Object.create(Shape.prototype);
Square.prototype.constructor = Square;

const sq = new Square();
sq.draw(); // Inherited from Shape


// 👉 এখানে:

// Square.prototype = Object.create(Shape.prototype)
// মানে Square এখন Shape এর property ও method use করতে পারবে।

// constructor ঠিক করে দেওয়া হলো যাতে Square নিজেকে চিনে।

// 🔹 4️⃣ Prototype Chain Visualization

// sq → Square.prototype → Shape.prototype → Object.prototype

// JavaScript যখন sq.draw() চালায়, তখন:

// প্রথমে sq object এ খোঁজে

// না পেলে Square.prototype এ যায়

// না পেলে Shape.prototype এ যায়

// তারপর Object.prototype এ যায়
