var Rectangle = function(height,width){
  this.width = width;
  this.height = height;

  var position = {
    x:111, y:222
  }


  this.draw = function(){
    console.log('I am rectangle');
    this.printProperties()
    console.log(position);
    
  }


  //old way
  this.getPosition = function(){
    return position;
  }

  // best way - Getter

  Object.defineProperty(this, 'Getter_position',{
    get: function(){
      return position
    },
    set: function(value){
      position = value
    }
  })






  //private properties
  var privateProperties = function(){
    console.log('Rectangle width is ' + this.width);
    console.log('Rectangle height is ' + this.height);
  }.bind(this)

  this.printProperties = function(){
    console.log('Rectangle width is ' + this.width);
    console.log('Rectangle height is ' + this.height);
    privateProperties()
    
  }
}






var rect1 = new Rectangle(55,66);
rect1.draw()


console.log(
  rect1.getPosition()
);


rect1.Getter_position = {
  a:989,
  b:-9090
}

console.log(rect1.Getter_position);
