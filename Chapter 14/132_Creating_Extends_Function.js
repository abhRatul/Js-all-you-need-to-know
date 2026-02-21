

function extend(parent,child){
  child.prototype = Object.create(parent.prototype);
  child.prototype.constructor = parent;
}

//Parent Constructor
function Shape(color){
  this.color = color
  this.print = function(){
    console.log('Shape color is ');
  }
}

//Child Constructor
function Square(width, color){
  Shape.call(this, color)
  this.width = width;
  this.draw = function(){
    console.log('I am Squre');
  }
}


// Prototype method Inheritance
// Square.prototype = Object.create(Shape.prototype);
// Square.prototype.constructor = Square;
extend(Shape,Square) // Creating Extends Function in Javascript 



function Circle(height,color){
  Shape.call(this,color)
  this.height = height;
  this.properties= function(){
    console.log('I am Circle');
  }
}


// Prototype method Inheritance
// Circle.prototype = Object.create(Shape.prototype);
// Circle.prototype.constructor = Circle;
extend(Shape,Circle) // Creating Extends Function in Javascript 





var sqr1 = new Square(20, 'Red');
var shape = new Shape('red');
var circle = new Circle(99,'green');
