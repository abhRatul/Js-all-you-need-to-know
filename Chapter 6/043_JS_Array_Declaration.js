/*
Notes
 - javascript array declare korar 3 ti poddoti ase 
  - Array Literal
  - Array Constructor 
  - Declare and empty array
- Array index 0 theke count suru hoy
*/




// Array Literal Example
var arr = [1, 2, 3, 4, 5, 6, 7]
arr[7] = 8
console.log(arr); // [1, 2, 3, 4, 5, 6, 7, 8]

console.log(arr[0]); // 1
// index target kore amra array value dekhbo


console.log(arr[8]); // undefined
// array 8 number index e kono value nei, tai value set hoyese undefined

arr[20] = 21;
console.log(arr); // [1, 2, 3, 4, 5, 6, 7, 8, empty × 12, 21]
console.log(arr[20]);

// Array Constructor
var arr2 = Array(1, 2, 3, 4, 5);
console.log(arr2);

// New array example
var family = [
  'ratul', 'raha', 'happy'
]

console.log(family);

for(var i = 0; i < family.length; i++) {
  console.log(family[i]);
}














