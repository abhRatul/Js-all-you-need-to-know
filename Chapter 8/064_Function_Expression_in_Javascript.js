// Function Expression 👉 যখন তুমি একটা function বানিয়ে সেটাকে কোনো ভেরিয়েবল বা কনস্ট্যান্টে assign করো, তখন তাকে বলে Function Expression।

// example

var addition = function(a,b){
  return a + b;
}

// function(a,b) => Asyncronus function 

console.log(addition(1,2));

var sum = addition; console.log(sum);
console.log(sum(6,6));


console.log('------------revision 1--------------------------');
// kono funciotn define korar somoy, seta kono variable e assign kora ke bole function expression

var function_expression = function family_member(){
  console.log('ratul', 'happy', 'raha');
}

function_expression()



let object_function = function of(name,age){
  return {
    n1:name,
    a1:age
  }
}

let off = object_function('abh',30)
console.log(off);





