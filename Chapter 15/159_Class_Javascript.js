/*
Notes
  - Class er vitore jodi amra properties define korte chai, tahole amader constructor use korte hoy
  - constructor ekta special method 
  - prottekta class er sathe ekta default constructor thake 
  - conatructor ekbaroi call hobe

*/



// Class Syntax 
class Ractangle {
  constructor(height,width){
    this.h = height;
    this.w = width;
  }

  draw(){
    console.log('Drawing...');
  }
}


let rect = new Ractangle(50, 100);
console.log(rect); //Ractangle { h: 50, w: 100 } 
rect.draw(); // Drawing...


