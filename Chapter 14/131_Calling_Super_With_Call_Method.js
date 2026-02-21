function Shape(color){
  this.color = color
}

// Shape হচ্ছে parent constructor। this.color = color; → যেটা new Shape(...) বা Shape.call(this, ...) দ্বারা চালিত হবে, সেই object-এর color সেট করে।


function Square(width, color){
  Shape.call(this,color)
  
   //এটাই "calling super with call"
  // call() দিয়ে Shape ফাংশনকে চালানো হচ্ছে, কিন্তু this হিসেবে দেয়া হচ্ছে বর্তমানে তৈরি হওয়া Square instance-কে।
  // এর ফলে Shape এর সেই কোড (this.color = color) Square instance-এর উপর চলছে — অর্থাৎ sqr1.color সেট হবে।
  // এটি হলো classic ES5 উপায় parent constructor-এর initialization চালানোর (super constructor emulate করার) পদ্ধতি।

  this.width = width
}

// Square হচ্ছে child constructor।


Square.prototype = Object.create(Shape.prototype); // এখানে Square.prototype তৈরি করা হচ্ছে যাতে Square instances Shape.prototype থেকে methods (যেমন Shape.prototype.draw) inherit করতে পারে — এটি prototype chain গঠন করে।
Square.prototype.constructor = Square // Object.create করলে constructor link বদলে যায়; তাই আবার constructor ঠিক করা হয় যাতে instance.constructor ঠিক দেখায়।



// Shape.call(this, color) - Shape constructor-এর property গুলো কপি করে আনে - Instance-level (own properties) - constructor (instance-level) property ও method গুলো inherit
// Square.prototype = Object.create(Shape.prototype) - Shape এর method গুলো inherit করে - Prototype-level (shared methods)