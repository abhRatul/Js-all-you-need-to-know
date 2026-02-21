// Class is just a Factory to create Multiple object without code duplication 

// Class is like a machine

class Rect {
  constructor(width,height){
    this.w = width
    this.h = height
  }
  calculateArea(){
    return this.w * this.h
  }
  
  calculateRange(){
    return 2 * (this.w + this.h)
  }
}


var rect1 = new Rect(10,20)
var rect2 = new Rect(30,40)
var rect3 = new Rect(50,60)


console.log(rect1.calculateRange());

