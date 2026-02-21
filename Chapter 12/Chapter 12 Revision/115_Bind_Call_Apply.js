// call
//call() হলো JavaScript-এর একটা built-in function method, যা দিয়ে তুমি কোন object কে this হিসেবে সেট করে একটা function call করতে পারো।

function myFunc(c,d){
  console.log(this);
  console.log(this.a + this.b + c + d);
  
}

myFunc.call({a:40,b:50},20,30)

//Apply

myFunc.apply({a:99,b:1000},[900,200]);


// bind 

var bindFunc = myFunc.bind({a:1,b:2},4,5); // follow call syntax
bindFunc()
