// 👉 Pure Function মানে হলো —

// সবসময় একই input দিলে একই output দেবে।

// বাইরের কোনো ভ্যারিয়েবল বা স্টেট পরিবর্তন করবে না (no side effects)।



// Example 1

function sqr(n){
  return n*n;
}

var p1 = sqr(2);
console.log(p1);



// Now what is side effects ?
// Example 2

var n = 100;

function change(){
  n  = 500;
}
change()

console.log(n);


// Ekhan eamra dekhte passi. n er value change hoye jasse. Eta Pure function noy

// Example 2

var point = {
  x:45,
  y:55
}



function printPoint(point){
  point.x = 11,
  point.y = 22
}

printPoint(point)

console.log(point);

// This is not pure function


