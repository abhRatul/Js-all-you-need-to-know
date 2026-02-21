
for(let i=0; i<=10; i++){
  console.log(i);
}

//Even number add
let sum = 0;
let n = 10;
for(let i=0; i<=n; i++){
  if(i%2 === 0){
    sum += i    
  }
} 
console.log(sum); // 30

// Odd number add
let oddSum = 0;
for(let i=0; i<=n; i++){
  if( i % 2 != 0){
    oddSum += i
  }
}
console.log(oddSum); // 25

// Forloop object 
let obj = {
  name: 'Ratul',
  age:10,
  money:500,
  parent(){
    console.log('I have a parent');
  }
}

for(let k in obj){
  console.log(k, obj[k]);
}

//Object.keys
for(let key of Object.keys(obj)){
  console.log(key);
}

//Object.values
for(let v of Object.values(obj)){
  console.log(v);
}

// Object.entries
for(let [key,value] of Object.entries(obj)){
  console.log(key,value);
}






