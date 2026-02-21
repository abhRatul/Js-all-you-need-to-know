// Callback Function হলো এমন একটা ফাংশন, যেটাকে আরেকটা ফাংশনের আর্গুমেন্ট (parameter) হিসেবে পাঠানো হয় এবং পরবর্তীতে সেই ফাংশনের ভেতরে ডাকা (call) হয়।

// 👉 সহজভাবে: একটা ফাংশনের মধ্যে অন্য ফাংশনকে পাঠিয়ে পরে সেটাকে চালানো।




function callback(a, b, fn) {
  var result = fn(a,b)
  return result;
}

var add = callback(2,3,sum);
console.log(add);


function sum (a,b) {
  return a + b;
}



// Example 2

var minus = callback(10,5, function(){
  return 10 - 5;
})

console.log(minus);
