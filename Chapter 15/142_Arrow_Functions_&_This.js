// Arrow function e this window object ke refer kore 
// Arrow function er vitore baire theke this er jonno kono execution content, bind, call, apply ba kono object refer kaj kore na 
// Arrow function er jonno this sob somoy tar parent er this kei refer korbe


// Example 

// Normal Function 

var obj = {
  name: 'Abu Huraira Ratul',
  print: function(){
    console.log(this);
  },
  arrowPrint: () => {
    console.log('Return Window Object, because Arrow function er jonno this sob somoy tar parent er this kei refer korbe');
    console.log('Arrow function er vitore this er value banano, assign koar, create korar kono power nei');
    console.log('Arrow function er vitore amra baire theke kono context bole dite parbo na, jeta amra normal function e kore thaki ');
    
    console.log(this);
  }
}

console.log(obj.print());
obj.arrowPrint()



function test(){
  console.log(this);
}


console.log('Test function refer this to window object');
test()


console.log('Now because of call method, it refer to an empty object');

test.call({})


// Final Example 

let obj2 = {
  name: "Abu Hurayra Ratul",

  print: function(){
    setTimeout(function(){
      console.log('Hello');
      console.log('My name is ' + this.name); // refer to window object, because set time out is not the object funcion, it is another type funcion
      //setTimeout() এর ভিতরে থাকা function নিজস্বভাবে call হয়, object-এর context এ নয়।
    },5000)
  }
}



// এই সমস্যা সমাধানের ৩টি উপায় আছে:
// 🥇 ১. Arrow Function ব্যবহার করা

let objArrow = {
  name: "Abu Hurayra Ratul",

  print: function(){
    setTimeout(()=>{
      console.log('Hello');
      console.log('My name is ' + this.name); 
    },5000)
  }
}

// ২. self (বা that) variable ব্যবহার করা


let objSelf = {
  name: "Abu Hurayra Ratul",

  print: function(){
    let self = this;
    setTimeout(function(){
      console.log('Hello');
      console.log('My name is ' + self.name); 
    },5000)
  }
}



// ৩. .bind(this) ব্যবহার করা
let objBind = {
  name: "Abu Hurayra Ratul",

  print: function(){
    setTimeout(function(){
      console.log('Hello');
      console.log('My name is ' + this.name);
    }.bind(this),5000)
  }
}
