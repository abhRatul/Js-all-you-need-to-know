// Private Properties in JavaScript
// Private properties মানে — ক্লাসের (class) এমন প্রপার্টি বা ডেটা যা বাইরে থেকে সরাসরি অ্যাক্সেস করা যায় না। 👉 শুধু ক্লাসের ভেতর থেকেই ব্যবহার করা যায়।

// কেন দরকার?
// এটা data protection বা encapsulation এর জন্য ব্যবহৃত হয় — যাতে কেউ ভুল করে ক্লাসের ভিতরের গুরুত্বপূর্ণ ডেটা পরিবর্তন না করে।

var rectangle = function(height, width) {
  this.height = height;
  this.width = width;


  var position = {
    x:10,
    y:30
  }

  var private_properties = function(){
    console.log("I am private properties");
    console.log('My position is  x ' + position.x);
    console.log('My position is  y ' + position.y);
    
  }

  this.draw = function(){
    console.log('I am Rectangle');
    printProperties()
    private_properties();
  }

  var  printProperties = function(){
    console.log('My height is ' + this.height);
    console.log('My width is ' + this.width);
  }.bind(this) // bind add korar karone this.height, this.width access korte parsi
}



var rect1 = new rectangle(10,20);
rect1.draw()

