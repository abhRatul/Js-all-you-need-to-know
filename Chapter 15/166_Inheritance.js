/*
Notes
  - super() : Child class theke parent class er constructor call korar jonno use kora hoy.
    - Child constructor er prothom line e thakbe
*/


class Shape {
  constructor(color) {
    this.color = color;
  }
  drawing() {
    console.log('Drawing.....');
  }
}
// without inheritance
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  calculate() {
    return this.width * this.height;
  }
}
let r = new Rectangle(2, 3);
console.log(r);

//with inheritence Syntax

class Rectangle2 extends Shape {
  constructor(color,width, height) {
    super(color)
    this.width = width;
    this.height = height;
  }
  calculate() {
    return this.width * this.height;
  }
}
let r2 = new Rectangle2('red',2,3)
console.log(r2);
r2.drawing()
console.log(r2.width);

