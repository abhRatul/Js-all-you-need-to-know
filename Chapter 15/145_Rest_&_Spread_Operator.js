// function er parameter chara ...(tinta dot) amra jekhanei use kori, eta spread operator
// (...) jodi function parameter e use kori tahole rest operator
// rest operator hobe function er last parameter, er pore kono parameter thakte parbe na 


// rest operator example

function sum(...num){
  console.log(num);
  return num.reduce((a,b)=>a+b);
}




var restSum = sum(1,2,3,4,5,6,6);
console.log(restSum);




// Spread operator

let a = [1,2,3,4,5,6,7,8];
console.log(...a);


let obj = {
  name: 'abu',
  age:23,
  mobile: '01611311298'
}


let obj2 = {
  ...obj
}

console.log(obj2); // Modern way to clone a object without mutation
// If we change the value of obj, now obj2 not change


//Example

obj.name = 'Happy';

console.log(obj);
console.log(obj2);




