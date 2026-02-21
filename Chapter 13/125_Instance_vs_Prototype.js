var Squre = function(width){
  this.width = width
}


// Object er vitore properties and method guluke bole instance


var sqr1 = new Squre(20);
var sqr2 = new Squre(30);




Squre.prototype = {
  draw: function(){
    console.log("I am Draw");
  },
  toString: function(){
    return 'I AM Hello'
    // console.log("I am toString");
  }
}

console.log(sqr1);
console.log(sqr2);

console.log(Object.getPrototypeOf(sqr1) === Object.getPrototypeOf(sqr2));


console.log(Squre);



