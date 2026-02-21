// amra in operator use kore object property iterate korte pari

// example 

var point = {
  x: 12, y: 15, z: 18, a: 25
}

console.log(point); // { x: 12, y: 15, z: 18, a: 25 }

console.log('x' in point); // true
// boolean value return korbe 


// for in loop diye amra object iterate korte pari 

for( var i in point ){
  console.log(i); // x y z a 
  console.log(point[i]); // use array notation access object property values ( 12, 15, 18, 25 )
}

