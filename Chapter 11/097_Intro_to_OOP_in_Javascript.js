// Jokhon kono function object er vitore thake tokhon take bole Method.


// What is OOP?

// 👉 OOP (Object-Oriented Programming) হচ্ছে এমন একটি প্রোগ্রামিং ধারা
// যেখানে কোডকে ছোট ছোট object আকারে সাজানো হয়।
// প্রত্যেকটা object-এর মধ্যে থাকে:

// Properties (ডেটা)

// Methods (কাজ করার নিয়ম)

// 🔸 সহজ ভাষায়:
// OOP = Data + Behavior একসাথে রাখা।


// কেন OOP দরকার?

// কারণ:

// কোড পুনঃব্যবহারযোগ্য (Reusable)

// কোড সাজানো (Organized)

// Maintain করা সহজ

// বাস্তব জগতের জিনিসের মতো প্রোগ্রাম বানানো যায়


// Procedural 

var width = 10
var height = 20

function calculateArea(width, height){
  return width * height;
}

function calculateRange(width, height){
  return 2 * (width + height)
}

var area = calculateArea(width, height);
var range = calculateRange(width, height)


// Object Oriented 

var rect = {
  width:10,
  height:20,

  calculateArea: function(){
    return this.width * this.height;
  },

  calculateRange: function(){
    return 2 * (this.width + this.height)
  }
}

var area2 = rect.calculateArea();
var range2 = rect.calculateRange();