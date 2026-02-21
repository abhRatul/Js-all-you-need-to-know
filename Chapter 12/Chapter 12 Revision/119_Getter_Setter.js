var Rectangle = function (width, height) {
  //properties
  this.width = width;
  this.height = height;

  //Private Properties
  var position = {
    x: 25,
    y: 35
  }

  //Method
  this.draw = function () {
    console.log(position);
    console.log('I am Rectangle');
    this.printProperties()
  }

  //position property baire theke access korte chaile use korte hobe
  this.getPosition = function(){
    return position
  }


  //better way to access private property
  Object.defineProperty(this, 'position',{
    get: function(){
      return position;
    },
    set:function(value){
      position = value
    }
  })


  this.printProperties = function () {
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}


var rect1 = new Rectangle(1, 2);
rect1.draw()


console.log(
  rect1.getPosition()
);


console.log(rect1.position);

// set the private property value from outside

rect1.position = {
  x:111,y:222
}


console.log(rect1.position);


