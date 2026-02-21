/*
Notes
  - Sort
    - Sort diye array er elements ke alphabetically or numerically sajano hoy.
    - By default sort string hisebe tulona kore
  - Some
    - kompokhkhe ekta element shorto puron korlei true hobe 
    - sob gulu false hole false hobe
  - Every
    - Sob element condition puron korle true 
    - ekta fail korle sob fail 
*/


// Exmaple Basic string sorting 
let name = ['ratul', 'arif', 'Babul']
name.sort();
console.log(name); // [ 'Babul', 'arif', 'ratul' ]


/*
Notes
  - Problem number sort korle vul ase 
  - Javascript number ke string hisebe compare kore 
*/
let number = [10,3,4,5,30];
number.sort();
console.log(number); //[ 10, 3, 30, 4, 5 ]

/*
Solution
  - Ascending 
*/
number.sort((a,b) => a - b);
console.log(number); //[ 3, 4, 5, 10, 30 ]



/*
Solution
  - Descending
*/
number.sort((a,b) => b - a)
console.log(number);


// Object sorting example 
let sortObject = [
  {name:'ratul', age:27},
  {name:'raha', age:7},
  {name:'happy', age:22},
  {name:'dad', age:200},
]
sortObject.sort((a,b) => a.age - b.age);
console.log(sortObject);

/*
Output:
[
  { name: 'raha', age: 7 },
  { name: 'happy', age: 22 },
  { name: 'ratul', age: 27 },
  { name: 'dad', age: 200 }
]
*/



/*
Some Method
*/

let someNumbers = [2,3,56,33,69,55,76];
let devisibleEleven =  someNumbers.some((n) => n % 11 === 0);
console.log(devisibleEleven); // true
// Because 33,55 divisible by 11


// Real world example - user exist ki na 
let users = ['ratul', 'raha', 'apple', 'happy'];
let userExist = users.some((n) => n === 'raha');
console.log(userExist); // true


//object example
let someObject = [
  {name:'fan', price:10000},
  {name:'bulb', price:20000},
  {name:'ac', price:1000},
  {name:'mobile', price:500},
]

let hasCheap = someObject.some((n) => n.price < 1000);
console.log(hasCheap); // true



/*
Every
*/














/*


var arr = [11, 22, 55, 66, 2, 1, 4, 5, 9, 3, 2, 1];


// Srting Method original array kei change kore dibe, notun kono array  return korbe na 


arr.sort();
console.log(arr); // [1, 1, 11, 2,  2, 22, 3,  4, 5, 55,66, 9]

var arr2 = [11, 22,-5, 55, 66,-3, 2, 1, 4, 5, 9,-10, 3, 2, 1];
arr2.sort();
console.log(arr2); // [ -10, -3, -5, 1, 1, 11,   2,  2, 22, 3, 4,  5,  55, 66,  9] output vul ase. 


// Ei problem so;ve korar jonno amra ei code use korbo

arr2.sort(function(a,b){
  return a - b;
})

console.log(arr2); // [ -10, -5, -3, 1, 1,  2,  2,  3,  4, 5, 9, 11, 22, 55, 66] output ok.

// Ascending = ছোট থেকে বড় ক্রমে সাজানো।
// Descending = বড় থেকে ছোট ক্রমে সাজানো।


// Descending


arr2.sort(function(a,b){
  if (a>b) {
    return -1;
  } else if (b > a) {
    return 1
  } else {
    return 0;
  }
})

console.log(arr2); // [ 66, 55,  22, 11, 9, 5,  4,  3,   2,  2, 1, 1, -3, -5, -10]




// Now sorting object array 

var persons = [
  {
    "name": "A",
    "age": 20
  },
  {
    "name": "B",
    "age": 81
  },
  {
    "name": "C",
    "age": 52
  },
  {
    "name": "D",
    "age": 3
  },
  {
    "name": "A",
    "age": 2
  },
  {
    "name": "A",
    "age": 90
  }
]


persons.sort(function(a,b){
  if(a.age > b.age) {
    return 1;
  } else if ( a.age < b.age) {
    return -1;
  } else {
    return 0;
  }
})

console.log(persons);

// [
//   { name: 'A', age: 2 },
//   { name: 'D', age: 3 },
//   { name: 'A', age: 20 },
//   { name: 'C', age: 52 },
//   { name: 'B', age: 81 },
//   { name: 'A', age: 90 }
// ]


var res1 = arr2.every(function(value){
  return value % 2 === 0;
})


console.log(res1);



var res2 = arr2.some(function(value){
  return value % 2 === 0;
})


console.log(res2);




*/