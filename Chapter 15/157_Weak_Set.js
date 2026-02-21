/*
Notes 
  - weakset er majhe kono primitive data rakha jabe na 
  - weakset e sudhu matro object rakha jabe 
      - kono kichu null korar ortho holo, jake null kora hoyese, tar related joto data memory te ase take delete kore deya, vanish kore deya 
      - sob jay jayga theke a er value remove hoye jaoyar kotha chilo
      - 
*/


let a = {a:10}, b={b:20};
let set = new Set([a,b]);
console.log(set); // Set(2) { { a: 10 }, { b: 20 } }

a = null;
console.log(set); // Set(2) { { a: 10 }, { b: 20 } }

// ekhane a er value null kora hoyese, but set er majhe ekhono a er value roye gese 
// valo kore bujar jonno example 
let arr = [...set];
console.log(arr); // [ { a: 10 }, { b: 20 } ] 

// ekhane a er value thakar kotha na, but amra a er value passi. ja memory leak korte pare 
// ei problem solve korar jonno eseche weakSet
 let c = {c:30}, d={d:40};
 let weakSet = new WeakSet([c,d]);
 console.log(weakSet);
 
 c = null;
 console.log(weakSet.has(d)); // true 
 console.log(weakSet.has(c)); // false 

 // garbaje problem theke bachar jonno amra weak set use korte pari 
 
 









/*

let a = {a:10}, b = {b:20};

let set  = new Set([a,b]);


console.log(set);


// set ke array te convert korar poddoti holo

let arr = [...set]; // set array te convert hoye gelo 
console.log(arr); 

// ekhane a er value thakar kotha na, but amra a er value passi. ja memory leak korte pare 
// ei problem solve korar jonno eseche weakSet

// Example 
let c = {c:50}, d={g:60}
 let weakset = new WeakSet([c,d]);
 console.log(a);
 console.log(b);

 c = null
 
 console.log(weakset);
 console.log(weakset.has(c));
 
 */

 


