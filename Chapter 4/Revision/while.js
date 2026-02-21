/*
Notes
  - While loop sorasori object er upor iterate korte pare na. karon object iterable noy 
  - Object er key,value array baniye loop chalate pari
*/

let objectWhile = {
  name: 'Raha',
  age:'4 Months',
  mother:'Happy',
  father:'Ratul'
}

let objArr = Object.entries(objectWhile);
let objKeys = Object.keys(objectWhile);
console.log(objKeys);

console.log(objArr);


let i = 0;
while(i < objArr.length){
  let [key,value] = objArr[i]
  console.log(key);
  console.log(value);
  i++
}


let j = 0;
while(j < objKeys.length){
  let k = objKeys[j]
  console.log(objectWhile[k]);
  j++
} 




