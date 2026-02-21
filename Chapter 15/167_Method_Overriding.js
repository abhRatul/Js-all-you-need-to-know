/*
Notes
 - Method overriding : Child class same name method likhle seta parent class er method ke overide kore
*/



// example
class Shape {
  constructor(){

  }
  drawing(){
    console.log('I am a Shape Class. I am a Parent Class');
  }
}



class Rectangle extends Shape {
  constructor(){
    super();
  }
  drawing(){
    console.log('I am overrideing the method of parent class.fak');
  }
}

let rect = new Rectangle()
console.log(rect);
rect.drawing()


