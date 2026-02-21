

var rect = {
  //properties
  width: 10,
  height: 20,

  //Method
  draw: function(){
    console.log('I am a Rectangle');
    console.log('My width is ' + this.width); // this.width or rect.width are same
    // console.log('My width is ' + rect.width); 
    
  }
}


rect.draw()


// object er vitore kono function thakle take bole Method. Method er vitore kono function thakle take bole function


var newRect = {
  width: 205,
  height: 210,
  draw: function(){
    console.log('I am a new Rectangle');
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}



newRect.draw()
newRect.width = 305;
newRect.draw()

// Object er sathe direct related function ke amra method bole thaki 