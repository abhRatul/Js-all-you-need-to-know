// Call,Apply 
//Bind 

// Call 
//  Pure function e this window object ke refer kore. But jokhon amra call use korbo
// tokhon baire theke amra amder posondo moto object refer kore dite parbo 

// Call Example 

function myFunc(){
  console.log(this);
  console.log(this.a + this.b);
}

// myFunc() 
// output: window object, NaN

myFunc.call({a:66, b:77})
myFunc.call({a:500, b:500})



// Another example

function callMyFunc(c,d){
  console.log(this);
  console.log(this.a + this.b + c + d);
}


callMyFunc.call({a:333,b:444},10,20)


// Apply Example


function applyMyFunc(c,d){
  console.log(this);
  console.log(this.a + this.b + c + d);
}


applyMyFunc.apply({a:666,b:777},[1000,2000])

// apply extra parameter array hisebe ney 


// Bind Example

function bindMyFunc(c,d){
  console.log(this);
  console.log(this.a + this.b + c + d);
}


var bindValue =  bindMyFunc.bind({a:2000,b:3000},1,2);
bindValue()






 
let arrr = [2,3,4,5,6,7,8];

function asyncmap(arr,callback){
  return arr.map(function(v){
    setTimeout(callback.bind(null,v),2000)
  })
}

asyncmap(arrr, function(v){
console.log(v * v);
})