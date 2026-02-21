/*
Notes
  - Literal diye create kora string premitive string (Most used)
  - String(): use kore string create korle take bole string constructor
*/


// String Literal
let strLiteral = "This is String Literal";
console.log(strLiteral);


//String Constructor
let stringConstructor = new String('Hello I am String constructor');
let stringConstructor2 = String('Hello I am String constructor');
console.log(stringConstructor);
console.log(typeof stringConstructor);
console.log(typeof stringConstructor2);



// convert into string 
let num = 1000;
console.log(num);
console.log(typeof num);
let strNum = String(num)
console.log(typeof strNum);


let num2 = num + '';
console.log(num2);
console.log(typeof num2);







