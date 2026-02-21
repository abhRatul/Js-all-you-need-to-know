// For of loop kaj korar jonno obossoi sei object ke iterable hote hobe, itarator thakte hobe 

let arr = [1, 2, 3, 4, 5];
let str = 'Hello';
let obj = {
  a:20,
  b:30
}

// example 1

for(let v of arr){
  console.log(v);
}


// example 2

for(let v of str){
  console.log(v);
}



// example 3

for(let v of obj) {
  console.log(v);
}

// TypeError: obj is not iterable