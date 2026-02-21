/*
Notes
  - class er vitore jodi amra kono property define korte chai, tahole seta obossoi constructor er majhe define korte hobe 
  - constructor er niche amra joto method define korbo, sob chole jabe amader prototype er vitore
*/



// Syntax 
class Rectangle {
  constructor(width, height) {
    this.w = width;
    this.h = height;
    this.name = 'Abu Ratul';
    this.a = this.age;
    this.another = function(){} // properties er sathe thakbe
  }
  // this.age = 30;( Not possible )
  age = 30;
  draw() {
    console.log('Drawing.....');
  }
}

let rect = new Rectangle(1,2); console.log(rect);
console.log(rect.age); // 30
console.log(rect.a); // 30



