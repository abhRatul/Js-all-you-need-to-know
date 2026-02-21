// Jekono object er constructor hosse, je function use kore oi object create kora hoyese, po function er reference

var CreateRectangle = function(width, height){
  this.width = width
  this.height = height

  this.draw = function(){
    console.log('I am Constructor Rectangle');
    this.printProperties()
  }

  this.printProperties = function(){
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}


var rect1 = new CreateRectangle(28,90);
rect1.printProperties()


