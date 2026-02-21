// Recursive Function হচ্ছে এমন একটা ফাংশন যেটা নিজেকেই আবার কল করে (call করে)।

// মানে —
// ফাংশনটা নিজের ভেতরেই আবার নিজেকে ডাকে, যতক্ষণ না একটা নির্দিষ্ট শেষ অবস্থা (base case) পাওয়া যায়।


// Example 1

function sayHi(n) {
  if (n === 0) {
    return
  }
  console.log('Hi, I am calling');
  sayHi(n - 1)
}


sayHi(5)


//Example 2 - Simmation

function sum (n) {
  if ( n === 1) {
    return 1
  }
  return n + sum(n - 1)
}

console.log(sum(10));

// Example 2 

function factorial(n){
  if(n === 1) {
    return 1
  }

  return n * factorial(n - 1)
}

console.log(factorial(3));


// exmaple 2

var arr = [1,2,3,4,5,6,7]

function arraySum(aR,lI){
  if(lI < 0){
    return 0
  }
  return aR[lI] + arraySum(aR, lI - 1)
}

console.log(arraySum(arr, arr.length - 1));





