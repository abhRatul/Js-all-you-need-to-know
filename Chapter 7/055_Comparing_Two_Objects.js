// Amra 2 ta object ke compare kora dekhbo. 


var obj1 = {
  a: 10, b: 20
}

var obj2 = {
  a: 10, b: 20
}

console.log(obj1 === obj2);

// JavaScript–এ object কখনো মান (value) দিয়ে তুলনা করে না, এটা location (reference) দিয়ে করে।

// 🧠 অর্থাৎ, দুইটা object একই ঠিকানায় (memory address) থাকলে তবেই true হয়।


// 🔥 উদাহরণ:
// তুমি দুইটা একরকম দেখতে বাক্স বানালে:


var box1 = { color: "red" }
var box2 = { color: "red" }
// দেখতে এক রকম, কিন্তু JavaScript ভাবে:

// "দুইটা আলাদা বাক্স। আলাদা জায়গায় বানানো। আমি এদের এক মনে করতে পারি না।"

// তাই box1 === box2 → false

// ✅ কখন true হবে?

var obj4 = { a: 10, b: 20 }
var obj5;
var obj4 = obj5;

console.log(obj1 === obj2);  // ✅ true

// এখানে obj2 হচ্ছে obj1 এরই আরেকটা নাম (same reference)।
// তাই দুইটা pointing করে একই object–কে।





// Compare example 1

if(obj1.a === obj2.a && obj1.b === obj2.b){
  console.log('True');
} else {
  console.log('False');
  
}


// Real world work example

console.log(JSON.stringify(obj1) === JSON.stringify(obj2));

// Stringify object ke string e convert kore
// tarpor compare korle duiti string er majhe compare hoy



