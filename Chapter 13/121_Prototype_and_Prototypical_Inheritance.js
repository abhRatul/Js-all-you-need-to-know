// Javascript e Prototype hosse parent class 

// In Javascript  every function and object has its own property called prototype

// JavaScript-এ প্রতিটি object-এর একটা hidden property থাকে, যার নাম হলো [[Prototype]] (বা __proto__ হিসেবে দেখা যায়)।

// Prototype হলো এমন একটা object যেটা থেকে অন্য object গুলো property এবং method উত্তরাধিকার (inherit) করে।

// Example

const person = {
  greet(){
    console.log('Hello');
    
  }
};



console.log(person);


const student = Object.create(person);



student.greet()


// এখানে কী হলো?

// student object-এর মধ্যে greet() নেই।

// তাই JavaScript student → তার prototype (person) এ গিয়ে খুঁজে পায়।

// এটাই Prototypical Inheritance।



// 🧬 2. Prototypical Inheritance কী?

// 👉 যখন একটি object অন্য object থেকে property বা method নেয় (inherit করে), সেটাকেই বলে Prototypical Inheritance।

// এটা Class-based Inheritance নয়, বরং Object-based Inheritance।


// example

const grandParent = { surename: 'Abu Ratul'};
const parent = Object.create(grandParent);
const child = Object.create(parent);


console.log(child.surename);




// Example 

var obj = {}
var obj2 = new Object()


console.log(Object.getPrototypeOf(obj) === Object.getPrototypeOf(obj2));
