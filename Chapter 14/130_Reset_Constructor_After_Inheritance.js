function Square(width){
  this.width = width
}

function Shape(){

}


Square.prototype =  Object.create(Shape.prototype)
// Amra jodi evabe Object er prototype define kori, tahole Square object er constructor (Square) Delete hoye zay, tai jodi evabe use kori tahole

Square.prototype.constructor = Square
// Eavabe amra constructor reset kore abr ferot ante pari 




Square.prototype.draw = function(){
  console.log('Draw');
}







var sqr = new Square(10);
var shape = new Shape();