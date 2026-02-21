/*

*/



function Shape(){
  this.draw = function(){
    console.log(this);
  }
}

let s = new Shape();

console.log(s.draw()); // s.draw() its a method

let s2 = s.draw(); // when we store the value of s1.draw() inside a variable, the s2 become function. so here this is undefined
console.log(s2); // undefined


