// Inner Function 👉 যখন তুমি একটা function এর ভিতরে আরেকটা function লেখো, তখন সেই ভেতরের function-টাকে বলে inner function।


// Example 1

function someThing(greet, name) {
  function sayHello () {
    console.log(greet, name);
  }
  sayHello()
}

someThing('Good Morning', 'raha' )




// Example 2

function getSomeThing (greet, name) {
  function getFirstName(){
    if(name) {
      return name.split(' ')[0]
    }
  }

  var message = greet + ' ' + getFirstName()
  console.log(message);
}


getSomeThing('Hello', 'Abh Ratul')




//  JS split() Method

// split() হলো JavaScript–এর একটা string method।
// এটা দিয়ে তুমি কোনো স্ট্রিংকে (string) ভেঙে ছোট ছোট অংশে (substrings) একটা array বানাতে পারো।

let fruits = "apple,banana,mango";
let arr = fruits.split(",");
console.log(arr);




console.log('---------------------------revisoin 1-----------------------------------');

//👉 Inner Function মানে হলো — একটা function-এর ভিতরে আরেকটা function লেখা। 
// অর্থাৎ, বাইরের function কে বলে outer function, আর ভিতরেরটাকে বলে inner function।

// example

function outer_function_1(name,greet){
  function inner_function_1(){
    console.log(greet + ' ' + name);
  }
  inner_function_1();
}


outer_function_1('raha', 'good morning')

//get the first name

function inner_outer_get_first_name(age,name){
  function get_first_name(){
    console.log(name.split(' ')[0]);
  }
  get_first_name()
}



inner_outer_get_first_name(27, 'abu huraira ratul');


// Summary
// 1) Inner Function - ফাংশনের ভিতরে আরেকটা ফাংশন
// 2) Access - শুধু outer ফাংশনের ভিতরে ব্যবহার করা যায়
// 3) ব্যবহার - Encapsulation, Closure, Modular Code
// 4) বিশেষত্ব - Outer এর ভ্যারিয়েবল মনে রাখতে পারে