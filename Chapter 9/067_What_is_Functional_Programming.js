// Functional Programming (FP) হলো একটা programming style / paradigm যেখানে আমরা প্রোগ্রামকে অনেকগুলো ছোট, pure function দিয়ে বানাই।

// JavaScript যেহেতু first-class functions সাপোর্ট করে (মানে ফাংশনকে ভ্যারিয়েবলে রাখা, অন্য ফাংশনে পাঠানো, রিটার্ন করা যায়), তাই JS দিয়ে functional programming করা যায়।


// Functional Programming মানে হলো —
// 👉 প্রোগ্রামকে ছোট ছোট pure function দিয়ে লেখা,
// 👉 বাইরের জিনিস পরিবর্তন না করে immutable data ব্যবহার করা,
// 👉 আর function-কেই first-class citizen হিসেবে ব্যবহার করা।


console.log('-------------------revision 1-------------------------------------');

// 🔹 Functional Programming কী?
// Functional Programming (FP) হলো এক ধরনের programming paradigm বা চিন্তাধারা যেখানে প্রোগ্রাম তৈরি করা হয় pure functions এবং immutable data (অপরিবর্তনযোগ্য ডেটা) ব্যবহার করে।
// 👉 এর মূল উদ্দেশ্য হলো কোডকে সহজ, পুনঃব্যবহারযোগ্য এবং কম বাগযুক্ত করা।

// 🔹 Functional Programming-এর মূল ধারণাগুলো

// 1. Pure Functions (বিশুদ্ধ ফাংশন) - একটি pure function সবসময় একই ইনপুটে একই আউটপুট দেয় এবং কোনো external state পরিবর্তন করে না।

// example

function pure_function_add(a,b){
  return a + b;
}

console.log(pure_function_add(2,4));

// Pure Function এর শর্তগুলো:
// Same input → Same output: - তুমি একই ইনপুট দিলে সবসময় একই আউটপুট দিবে।
// No side effects: - ফাংশন বাইরের কোনো ভ্যারিয়েবল বা ডেটা পরিবর্তন করবে না।













// 2. Immutability (অপরিবর্তনযোগ্যতা)
// Functional programming-এ ডেটা পরিবর্তন না করে তার নতুন কপি তৈরি করা হয়।

var numbers = [1,2,3,4];
const new_numbers = [...numbers,5]; // নতুন অ্যারে তৈরি করা হলো

console.log(numbers);
console.log(new_numbers);

















// 3. Higher-Order Functions - যে ফাংশন অন্য ফাংশনকে argument হিসেবে নেয় বা return করে, তাকে Higher-Order Function বলা হয়।

// Example Higher order function 

function higher_order_greet(name){
  return `Hello ${name}`
}

function high_order_process_greet(parameter_function, user){
  return parameter_function(user)
}


var element_highorder = high_order_process_greet(higher_order_greet,'ratul')

console.log(element_highorder);


// 4. First-Class Functions - JavaScript-এ ফাংশনগুলোকে ভ্যারিয়েবল হিসেবে সংরক্ষণ করা, প্যারামিটার হিসেবে পাঠানো বা রিটার্ন করা যায় — মানে এগুলো first-class citizen।

const frist_class_function = function(){
  console.log('Hello Mr');
}

frist_class_function()


// 5. Map, Filter, Reduce (Functional Array Methods) -এই তিনটি মেথড Functional Programming-এর সবচেয়ে গুরুত্বপূর্ণ অংশ।

// map() → প্রতিটি আইটেমে কিছু পরিবর্তন করে নতুন অ্যারে রিটার্ন করে
// example

const map_numbers = [2,34,56,73,42,31,51];
const map_doubled = map_numbers.map(function(n){
  return n * 2
})

console.log(map_doubled);


// filter() → নির্দিষ্ট শর্তে মিল থাকা আইটেমগুলো রেখে দেয়

const filter_numbers = map_numbers.filter(function(n){
  return n % 2 === 0;
})

console.log(filter_numbers);

// reduce() → সব আইটেম একত্র করে একটি মান তৈরি করে












