function myFunc(){
  console.log(this);
}

myFunc(); // this refers to window object
new myFunc() // Now this referes to empty object because of we use new before function all 



// This jei object er vitore use kora hobe , sob somoy sei object kei refer korbe
// Kono object chara this use kora hole, this window object ke refer korbe
// execution age this er value set hobe
// this compile time এ না, বরং function call হওয়ার সময় নির্ধারিত হয়। মানে — কোন object থেকে function call হলো, সেটার উপর this নির্ভর করে।

// example
var rect = {
  //properties
  width: 99,
  height: 88,

  //method 
  draw: function(){
    console.log('I am rectangle');
    this.printProperties()  // This jei object er vitore use kora hobe , sob somoy sei object kei refer korbe
  },
  printProperties: function(){
    console.log('My width is ' + this.width);
    console.log('My height is ' + this.height);
  }
}


rect.draw()


var squre = {
  width: 60,
  height: 60,
  draw: rect.printProperties
  // execution age this er value set hobe
// this compile time এ না, বরং function call হওয়ার সময় নির্ধারিত হয়। মানে — কোন object থেকে function call হলো, সেটার উপর this নির্ভর করে।
} 




squre.draw()