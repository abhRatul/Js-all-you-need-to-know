/*
Notes
  - Weakmap , weakset concept 100% same 
  - - Weakmap e sudhu matro object rakha jabe 
*/


// weakmap syntax 

let a = {a:20}, b={b:10};

let wm = new WeakMap([
  [a, 10],
  [b, 20]
])

console.log(wm.get(a));
a = null;
console.log(wm.get(a)); //undefined