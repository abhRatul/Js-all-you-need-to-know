// চল একদম সহজভাবে বুঝে নিই —
// 👉 **`this`** মানে হলো **"বর্তমান context বা যার কথা বলা হচ্ছে"**।
// অর্থাৎ, **কোন অবজেক্টে কাজ হচ্ছে, সেই অবজেক্টকেই `this` নির্দেশ করে।**

// ---

// ## 🔹 ১. Global Context এ

// ```js
// console.log(this);
// ```

// 👉 **Browser এ:** `this` মানে হবে `window` object
// 👉 **Node.js এ:** `this` মানে হবে `{}` (empty object)

// ---

// ## 🔹 ২. Inside a Function

// ```js
// function show() {
//   console.log(this);
// }
// show();
// ```

// 👉 **Normal function এ**, `this` = `window` (browser এ)
// কারণ এই ফাংশন কোনো অবজেক্টের property নয়।

// ---

// ## 🔹 ৩. Inside a Method (Object এর ভিতরে)

// ```js
// const person = {
//   name: "Ratul",
//   greet: function() {
//     console.log(this.name);
//   }
// };

// person.greet(); // "Ratul"
// ```

// 👉 এখানে `this` **person অবজেক্টকেই নির্দেশ করছে**, কারণ `greet` মেথডটি ওই অবজেক্টের ভেতরে আছে।

// ---

// ## 🔹 ৪. Inside an Arrow Function

// ```js
// const person = {
//   name: "Ratul",
//   greet: () => {
//     console.log(this.name);
//   }
// };

// person.greet(); // undefined
// ```

// 👉 **Arrow function** নিজের `this` তৈরি করে না।
// এটা **বাইরের scope** থেকে `this` নেয় (lexical `this`)।
// তাই এখানে `this` হলো `window`, `person` না।

// ---

// ## 🔹 ৫. Inside a Constructor Function

// ```js
// function Person(name) {
//   this.name = name;
// }

// const p1 = new Person("Ratul");
// console.log(p1.name); // "Ratul"
// ```

// 👉 এখানে `this` **নতুন তৈরি হওয়া object (p1)** কে নির্দেশ করে।

// ---

// ## 🔹 ৬. Using `call()`, `apply()`, `bind()`

// তুমি চাইলে `this` কে জোর করে সেট করতে পারো।

// ```js
// function greet() {
//   console.log(`Hello, ${this.name}`);
// }

// const user = { name: "Ratul" };

// greet.call(user); // Hello, Ratul
// ```

// 👉 এখানে `call()` ব্যবহার করে `this` কে `user` অবজেক্টে bind করা হয়েছে।

// ---

// ## 🎯 সংক্ষেপে মনে রাখো:

// | কনটেক্সট        | `this` কী নির্দেশ করে                |
// | --------------- | ------------------------------------ |
// | Global          | `window` বা `{}`                     |
// | Function        | `window` (strict mode এ `undefined`) |
// | Method          | যেই অবজেক্টে মেথড আছে                |
// | Arrow Function  | বাইরের `this`                        |
// | Constructor     | নতুন অবজেক্ট                         |
// | call/apply/bind | manually সেট করা object              |

// ---

// চাও চাইলে আমি একটা চিত্র বা ভিজ্যুয়াল ডায়াগ্রামসহ বুঝিয়ে দিতে পারি “`this` কীভাবে context বদলায়” — করে দেই?




function myFunc(){
  console.log(this);
}

myFunc();
// Now this refer to window object

new myFunc();
// Now this refer korbe empty object ke.

// 2 ta point mone rakhte hobe
// 1) this kono objct e use kora hole, sei object ke refer korbe sob somoy
// 2) this er value define hoy execution phase e. This jekhane execute hobe tar value ta nibe 

// Example 1 

var rect = {
  width: 20,
  height: 10,
  draw: function(){
    console.log('I am a rectangle');
    this.printProperties();
  },
  printProperties: function() {
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}

rect.printProperties();
rect.draw()



// Example 2

var another = {
  width: 5,
  height: 6,
  print: rect.printProperties
}

another.print()


// Jekono object er nijosso property, method ke bokhanor jonno bebohar kora hoy this 

console.log('--------------------------------------------------------Second Time---------------------------------------');


function secondMyFunc(){
  console.log(this);
}

// Object chara this console korbe window object ke 

secondMyFunc() // window object

new secondMyFunc()
// new keyword use korar jonne ekhon eta nijeke object e convert korese


var secondRect = {
  width: 205,
  height: 305,
  draw: function(){
    console.log('I am a Second Rectangle');
    this.printproperties()
  },
  printproperties: function(){
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}

secondRect.draw()

// This jekhane execute hobe sei object er value nibe