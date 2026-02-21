function Squre(width){
  this.width = width;
  this.getWidth =  function(){
    console.log('My width is ' + this.width);
  }
}


Squre.prototype = {
  draw: function(){
    console.log('I am draw');
  }
}

var s1 = new Squre(1);

console.log(s1.hasOwnProperty('width'));
console.log(s1.hasOwnProperty('draw'));
console.log(Squre.hasOwnProperty('draw')); // draw property Squre constructor function-এর prototype object-এর মধ্যে আছে,

console.log(Object.hasOwnProperty('draw'));



