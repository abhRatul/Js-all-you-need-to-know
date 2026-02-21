// Scope মানে হলো — কোন ভ্যারিয়েবল কোথা থেকে অ্যাক্সেস করা যাবে।

// ➡️ যখন আমরা কোনো ভ্যারিয়েবল ফাংশনের ভেতরে declare করি (যেমন var, let, const দিয়ে), তখন সেটা শুধু সেই ফাংশনের ভেতরে ব্যবহার করা যাবে।
// এই নিয়মকে বলে Function Scope।

// Example 1

var a = 'abc';

function x() {
  var a = 20;

  function y(){
    var a = 10;
    console.log(a);
  }
  console.log(a);
  y();
}

x()



// Example 2

function test(n){
  function a(){
    return n%3 === 0;
  }
  function b(){
    return n%5 === 0;
  }

  if(a() === b()){
    console.log(n + " is divisible by both 3 and 5" );
  }else{
    console.log('Not a valid Number');
  }
}

test(5)
test(15)
