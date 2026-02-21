for(var i = 1; i <= 10; i++){
  console.log(i);
}



// for(initializer, condition. increment)


// Even Number add
var sum = 0;

for(var a = 1; a <= 10; a++){
  if(a % 2 === 0 ){
    sum = sum + a
  }
}
console.log(sum);



// odd Number add

var sum2 = 0;
for(var b = 0; b <= 10; b++) {
  if (b % 2 === 1) {
    console.log(b);
    
    sum2 = sum2 + b;
  }
}

console.log(sum2);


// for loop object example

var obj = {
  name: 'Ratul',
  age:27,
  money:500
}


var arr = [
  {
    name:'a',age:20
  },
  {
    name:'b',age:30
  },
  {
    name:'c',age:40
  },
  {
    name:'d',age:50
  },
  {
    name:'e',age:60
  }
]


for(var i=0; i<arr.length; i++){
  if(arr[i].age < 40) {
    console.log(arr[i].name);
  }
}



console.log('------------------------------Revision 2--------------------------');

let rev2Arr = [1,2,3,'a','b','c'];


for(let i = 0; i < rev2Arr.length; i++){
  console.log('index ' +  i, 'value '+ rev2Arr[i]);
}


let rev2Obj = {
  name: 'Abu Huraira Ratul',
  wife:1,
  children:1,
  parent: function(){
    console.log('I have Parent');
  }
}


//for in loop
for(let key in rev2Obj){
  console.log(key);
  console.log(rev2Obj[key]);
}

// To iterate object using -  Object.keys(), for of loop
console.log('---------------Using Object.keys()-----------------------------');

for(let key of Object.keys(rev2Obj)){
  console.log(key,':',rev2Obj[key]);
}

// to iterate object values only using Object.vakues(), for of loop
console.log('----------------------Object.values()------------------------------');

for(let value of Object.values(rev2Obj)){
  console.log(value);
}


// To iterate Object values and keys using Object.entries(), for of loop
console.log('---------------------------Object.entries()--------------------------------');

for(let [key,value] of Object.entries(rev2Obj)){
  console.log(key,value);
}



