// object property ke 2 vabe access kora jay
// 1. Dot notation
// 2. array notation


// example dot notation 

var point = {
  x: 10,
  y: 20, 
  z: 30
}

point.a = 100;

console.log(point);
console.log(point.x);
console.log('point x + point y', point.x + point.y);


// example array notation 

console.log('Array Notation');

var show = 'x'



console.log(point['x']);

console.log(point[show]);

// আমরা JavaScript Object–এ array notation (obj["key"]) তখন ব্যবহার করি যখন নিচের যেকোনো পরিস্থিতি হয়:

// Key স্পেস বা বিশেষ ক্যারেক্টার যুক্ত হলে

let person = {
  "full name": "রাতুল হাসান"
};

console.log(person["full name"]); // ✅ OK
// console.log(person.full name); // ❌ ভুল, কারণ স্পেস আছে



// Key ভ্যারিয়েবল হিসেবে থাকলে (Dynamic key access)

let key = "age";
let person2 = {
  name: "রাফি",
  age: 25
};

console.log(person2[key]); // ✅ ২৫


// Key নাম সংখ্যা হলে

let obj = {
  100: "hello"
};

console.log(obj["100"]);  // ✅ hello
console.log(obj[100]);    // ✅ hello (JavaScript নিজে সংখ্যাটাকে string বানিয়ে নেয়)


// Loop বা প্রোগ্রামেটিকলি Key অ্যাক্সেস করার সময়

let student = {
  name: "সুমন",
  roll: 12,
  class: "Ten"
};

for (let key in student) {
  console.log(student[key]); // ✅ সব মান দেখাবে
}



console.log('--------------------------------Revision 1----------------------------');

console.log('-------------------Dot Notation-----------------------------------');

var object_dot_notation = {
  name: 'raha',
  age: '60 days',
  mother: "happy"
}

console.log(object_dot_notation.name);

object_dot_notation.father = 'ratul';
console.log(object_dot_notation);


console.log('--------------------------Array Notation--------------------------');
console.log('---------------kokhon use korbo-------------------------------------');
//1) space ba bises character add hole
//example

var object_space_bises = {
  'full name': 'Abh Ratul'
}

console.log(object_space_bises['full name']);


// object er key variable e define korle

var full_name_1 = 'full name';
console.log(object_space_bises[full_name_1]);


// object er kay number hole

object_space_bises[100] = 100;

console.log(object_space_bises);


// loop e kew access korar somoy
console.log('---------------------loop object property--------------------------------');


for( var i in object_space_bises){
  console.log(object_space_bises[i]);
  
}

















