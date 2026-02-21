// 🔹 First Class Function (JavaScript)
// Simple Definition:


// 👉 JavaScript-এ functions কে ordinary value (variable এর মতো) হিসেবে ব্যবহার করা যায়।
// মানে —

// ফাংশনকে ভ্যারিয়েবলে রাখা যায়,

// আর্গুমেন্ট হিসেবে পাঠানো যায়,

// অন্য ফাংশন থেকে return করা যায়।


function add(a,b) {
  return a + b;
}

// Funciton can be stored in a variable 
// Example

var sum  = add;
console.log(sum);
console.log(sum(1,2));


// Function can be stored in an array
// Example

var arr = [];
arr.push(sum);
console.log(arr);
console.log(arr[0]);
console.log(arr[0](2,3));


// Function can be stored in an object

// Example

var obj = {
  sum:add


}

console.log(obj.sum);
console.log(obj.sum(10,20));


// We can create function as we need
// Example

setTimeout(function(){
  console.log("We have created ......");
  
}, 20000)

