/*
Notes
  - Higher Order Function : Je function onno function ke argument hisebe ney/kono funtion ke return kore, take high order function bole.
*/


function add(a,b){
  return a + b;
}

function manipulate(a,b,fn){
  var c = a + b;
  var d = a - b;

  function multiply() {
    var m  = fn(a,b);
    return c*d*m;
  }
  return multiply;
}


var multiply = manipulate(10,5,add)

console.log(multiply());
