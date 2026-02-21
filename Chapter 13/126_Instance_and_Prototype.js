function Squre (width){
  this.width = width,
  this.getWidth = function(){
    console.log('My width is ' + this.width);
    // this.draw()
  }
}





Squre.prototype = {
  draw: function(){
    console.log('Draw');
    this.getWidth()
  }
}


var sqr1 = new Squre(99)
var sqr2 = new Squre(11)


// console.log(sqr1.getWidth());

sqr1.draw()
