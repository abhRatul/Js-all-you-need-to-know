// When We Use Constructor pattern, we need to follow a naming convention
// First letter of the variable is Capital letter 

var CreateConstructorPattern = function(width,height){
  this.width = width;
  this.height = height;

  this.draw = function() {
    console.log('I am Rectangle');
    this.printProperties()
  }

  this.printProperties = function(){
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}

var rect1 = new CreateConstructorPattern(9,10);
rect1.printProperties()