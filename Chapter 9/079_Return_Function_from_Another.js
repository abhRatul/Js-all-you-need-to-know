// "Return function from another function" মানে হচ্ছে — একটা ফাংশন থেকে আরেকটা ফাংশনকে রিটার্ন করা।

// এটাকে বলে 👉 Higher-Order Function
// (মানে এমন ফাংশন যেটা অন্য ফাংশন নেয় বা রিটার্ন করে)




// Example

function greet(name){
  function greetings(msg) {
    return name + ' ' + msg + '!'
  }
  return greetings;
}


var ratul = greet('Ratul');


console.log(ratul);
console.log(ratul('Good Morning'));


// Example 2


function base(b){
  function power(p){
    var result = 1;
    for(var i = 0; i < b; i++){
      result *= p  
    }
    return result
  }
  return power;
}



var base10 = base(10);
console.log(base10(2));

