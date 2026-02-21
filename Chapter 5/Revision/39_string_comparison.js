/*
Notes
  - Javascript uses lexicographic system to compare string
  - small letter > capital letter 
  - (a to z) => z > a 
  - (A to Z) => Z > A
  - String vs number comparison
    - string convert to number 
  - String + Number 
    - Number convert to string
*/

let a = 'abc';
let b = 'bcd';

console.log(a > b); // false
console.log(b > a); // true


console.log('001' == 1); // true
console.log('001'+ 1); // 0011
