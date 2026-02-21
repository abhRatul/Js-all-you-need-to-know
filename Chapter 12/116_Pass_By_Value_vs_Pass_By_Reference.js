// pass by value vs pass by reference
//call by value vs call by reference




// Example premitive data 
var n = 10;

function change(n) {
  n = n + 100;
  console.log(n);
}



change(n) // 110

// এখানে n ফাংশনের ভেতরে শুধু লোকাল কপি হিসেবে যায়।
// change() ফাংশনে n বাড়ে (১০ → ১১০), কিন্তু বাইরে থাকা n অপরিবর্তিত থাকে (১০)।

// 👉 কারণ প্রিমিটিভ ভ্যালু (number) ফাংশনে পাস হয় by value, not by reference.



// Notes : Function er vitore argument hisebe jodi kono primitive data pass kori, thaole function body kono vabe sei data change korte parbe na



console.log(n); // 10



// Example Object 

var obj = {
  a:10,
  b:20
}


function changeObj(kb){
  kb.a = kb.a + 100
  kb.b = kb.b + 100
  console.log(kb);
}



changeObj(obj) // { a: 110, b: 120 }

console.log(obj); // { a: 110, b: 120 }

// Notes : Jodi funcion er vitore arguments akare object ke pass kori, ar function body te object er kono kichu change kora hoy, tahole somosto jaygay object er value change hoye jabe

