// Default Parameters in Javascript
// Jodi function e amra default parameter use kori, tahole baire theke kokhono null or undefined value hisebe pathano jabe na 

// Example


function sqr(n){
  return n * n;
}



let sqr1 = sqr() // output: NaN 
console.log(sqr1);



function sqrDefaultParameter(n=5){
  return n * n;
}


let sqr2 = sqrDefaultParameter();
console.log(sqr2); // output: 25



// Example 2

function greet(name,msg){
  console.log(`${msg} my dear ${name}`);
}


greet(); // output: undefined my dear undefined


// using default parameter 

function greetDP(name='Abu',msg='Hello'){
  console.log(`${msg} my dear ${name}`);
}

greetDP() // Hello my dear Abu
