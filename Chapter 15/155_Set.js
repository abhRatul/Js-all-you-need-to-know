/*
Notes
 - Set holo emon ekti collection jekhane duplicate value thake na 
 - ek value ekbaroi thakbe
 - Age javascript er jonno only data structure hisebe shudhu array chilo
 - ekhon ES6 e amra notun duti data structure peyesi
   - Set 
   - Map 

 - Set important methods 
   - add(value)   : Set e notun value add kore 
   - delete(value): Value delete kore dey 
   - has(value)   : Value ase kina check kore 
   - clear()      : Sob value muche dey 

*/



// Set Syntax 
let set = new Set([1,2,3,4,5,6]);
console.log(set); // Set(6) {1,2,3,4,5,6}
console.log(typeof set); // object 


// add(value)
set.add(7);
console.log(set); // Set(7) { 1, 2, 3, 4, 5, 6, 7 }

// delete(value)
set.delete(7);
console.log(set); // Set(6) { 1, 2, 3, 4, 5, 6 }

// has(value)
console.log(set.has(6)); // true


// set er jonno projojjo na. Optional hisebe ase. eta iterator return kore 
console.log(set.values());
console.log(set.keys());



// Array theke dulicate value remove korte set use kora hoy 
let arr = [1,2,2,3,4,4,5];
let unique = [...new Set(arr)];
console.log(unique);



// set to array 
let s = new Set([11,21,31,141,51,61,71,81,91])
let arrs = [...s];
console.log(arrs); // [ 11, 21, 31, 141, 51, 61, 71, 81,  91 ]








