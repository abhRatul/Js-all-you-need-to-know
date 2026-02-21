// 🧠 Currying মানে কী?

// Currying হলো এমন একটা টেকনিক যেখানে
// 👉 একটা ফাংশন একসাথে একাধিক আর্গুমেন্ট না নিয়ে
// বরং একটা আর্গুমেন্ট নিয়ে আরেকটা ফাংশন রিটার্ন করে,
// যেটা আবার পরের আর্গুমেন্ট নেয়,
// এভাবে ধীরে ধীরে সব আর্গুমেন্ট নেয়া হয়।



function add(a,b,c){
  return a + b + c;
}

console.log(add(1,2,3));

function curring (a){
  return function(b){
    return function(c){
      return a + b + c;
    }
  }
}


console.log(curring(2)(3)(6));

