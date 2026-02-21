/*
Notes 
  - Most important javascript array methods

    # Adding/Removing Elements
    - push()    - শেষে element যোগ করে
    - pop()     - শেষে element বাদ দেয়
    - unshift() - শুরুতে element যোগ করে
    - shift()   - শুরু থেকে element বাদ দেয়

    # Searching Elements
    - includes() - value আছে কিনা (true/false)
    - indexOf()  - value কোন index এ আছে
    - find()     - শর্ত মিলে প্রথম element return করে
    - findIndex()- শর্ত মিলে প্রথম element এর index

    # Looping/Iteration 
    - forEach() - প্রতিটি element loop করে
    - map()     - নতুন array তৈরি করে (transform )
    - filter()  - শর্ত অনুযায়ী array ফিল্টার করে
    - redeuce() - সব element যোগ-বিয়োগ/summary করে
    
    # Sorting/Reversing
    - Sort()    - array sort করে
    - reverse() - array উল্টে দেয়
    
    # Extracting/Coping
    - slice() - array থেকে অংশ কেটে নেয় (copy করে) → কিন্তু original array পরিবর্তন করে না
    - splice()- array থেকে element remove বা add করে → এবং original array পরিবর্তন করে

    # Combining/Joining
    - concat() - দুইটা array merge
    - join()   - 

    # Converting
    - toString()

*/



// Example Adding/Removing Elements
let arr1 = [1,2,3,4,5,6];
arr1.push(7);
console.log(arr1);
arr1.pop();
console.log(arr1);
arr1.unshift(0)
console.log(arr1);
arr1.shift();
console.log(arr1);


//Example Searching Elements On Array 
console.log(arr1.includes(1));
console.log(arr1.indexOf(1));
let foundArr1 = arr1.find(function(x){
  return x > 2
})
console.log(foundArr1);

let findIndexArr1 = arr1.findIndex(function(x){
  return x > 4;
})
console.log(findIndexArr1);


// Example Looping/Iteration
arr1.forEach(function(item){
  console.log(item);
})

let mapArr = arr1.map(function(x){
  return x * 2
})
console.log(mapArr);

let filterArray = arr1.filter(function(item){
  return item % 2 === 0
})
console.log(filterArray);


let sum = arr1.reduce(function(preValue, nextValue){
  return preValue + nextValue
})

console.log(sum);


 // Extracting/Coping
let sliced = arr1.slice(0,3);
console.log(sliced);
let sliced2 = arr1.slice(2)
console.log(sliced2);
let sliced3 = arr1.slice(-2)
console.log(sliced3);

let spliced = arr1.splice(0,2,'a','b');
console.log(spliced);
console.log(arr1);










/*
var arr = [4, 6, 15, 89, 50, 60];
var arr2 = [55, 89, 90, 67, 60];

console.log(arr.join(',')); // 4,6,15,89,50,60
console.log(typeof arr.join(' ')); // string

// console.log(arr.fill(0)); 
// main array value change kore fele
// [0, 0, 0, 0, 0, 0]

var arr3 = arr.concat(arr2); // Main array change kore na, array notun value return kore, ja arr3 te assign kora hoyeche
console.log(arr3);

console.log(Array.isArray(arr3)); // true
// Variable er value array ki na, eta check kore boolean value return kore



// Right way to duplicate a array

var arr5 = [1,2,3,4,5,6,7,8,9]

var arr6 = Array.from(arr5);

console.log( 'Array 6' ,arr6);
console.log('Array 5', arr5);


// New Example

console.log('------------------------------New Example------------------------------------------------');



var family_1 = ['abu', 'ratul'];
var family_2 = ['happy', 'hadiya'];

var family_3 = family_1.join(family_2);

console.log(family_3);

var str = 'I am Bangladesh'



console.log(Array.from(str));











// 

var arr7 = [1,2,3,4,5,6,7,8,9]
var arr8 = [11,21,31,41,51,61,711,81,91]

arr7 = arr8

// এভাবে করলে, arr5 আর arr6 একই array কে reference করছে। মানে এখন arr5 আর arr6 একসাথে একই array কে point করে। যদি তুমি arr5 বা arr6 এর কোনটিতে পরিবর্তন করো, তাহলে দুটোতেই পরিবর্তন দেখা যাবে।

arr8[0] = 999;
console.log(arr7[0]); // Output: 999
// 🔁 এইটা তুমি চাও না, কারণ তুমি চাও arr6 এর একটি নতুন কপি arr5 তে রাখো, reference না।





// তুমি যদি arr6 এর একটি ডিপ কপি (shallow copy) arr5 এ রাখতে চাও (মানে দুটো আলাদা array হবে), তাহলে নিচের যেকোনো উপায় ব্যবহার করো:

// 1. Spread Operator (সবচেয়ে জনপ্রিয় ও সহজ)

// arr5 = [...arr6];


// 2. slice() Method

// arr5 = arr6.slice();


// 3. Array.from()

// arr5 = Array.from(arr6);


// 4. concat()

// arr5 = [].concat(arr6);


*/




