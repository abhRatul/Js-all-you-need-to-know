// Return some thing from a function 

// Return in JavaScript 👉 যখন তুমি একটা function থেকে কোনো value/ফলাফল বের করে বাইরের দুনিয়ায় পাঠাতে চাও, তখন return ব্যবহার করো।

// example

function argumentsAdd(){
  var add = 0;
  for(var i=0; i < arguments.length; i++){
    add = add + arguments[i]
  }
  console.log(add);
}

// argumentsAdd(1,2,3,4,5,6,7,8,9,10)

var a = argumentsAdd(1,2,3)
console.log(a); // Undefined

// jokhon amra function theke kono kichu return korbo thik tokhoni amra, sei value kono variable e  store korte parbo

// Example 

function argumentsAdd2(){
  var add = 0;
  for(var i=0; i < arguments.length; i++){
    add = add + arguments[i]
  }
  return add;
}


var b = argumentsAdd2(1,2,3,4);
console.log(b);

// return statement funciton er output section 
// Return jekono data hote pare 
//Return statement ekbar call hoye gele, tar nicher kono code ar run hobe na 


// Example 2

function person(name, email){
  return{
    name1: name,
    email1: email
  }
}

var p1 = person('aburatul', 'abu@gmail.com');

console.log(p1);


console.log('----------revision 1------------------');

// return হলো এমন একটি statement, যা কোনো function এর কাজের ফলাফল (output) বাইরে পাঠায়।

function add_return_arguments(){
  var add = 0;
  for(var i = 0; i < arguments.length; i++){
    add = arguments[i] + add;
  }
  return add;
  console.log('kaj korbe na, return hoye gele, return er por kono code kaj kore na ');
  
}

// function return korle sei value variable e store kora jay, like 

var return_value = add_return_arguments(1,2,3,4,5,6,7);
console.log(return_value);



// example 2 object return

function person(name,age){
  return {
    n:name,
    a:age
  }
}


var return_person = person('ratul',28);
console.log(return_person);
