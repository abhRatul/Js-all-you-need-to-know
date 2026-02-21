//while loop sorasori object er upor iterate korte pare na, karon object iterable noy
// tobe amra object er key,values ke array baniye loop chalate pari 

// example

let rev2Obj = {
  name: 'Abu Huraira Ratul',
  wife:1,
  children:1,
  parent: function(){
    console.log('I have Parent');
  }
}

const rev2Keys = Object.keys(rev2Obj)
const rev2KeysValues = Object.entries(rev2Obj)

// Object.keys() + while loop 
console.log(rev2Keys);
console.log(rev2KeysValues);

let i = 0;

while(i < rev2Keys.length){
  const key = rev2Keys[i]
  console.log(key,rev2Obj[key]);
  i++
}


let j = 0;
while( j < rev2KeysValues.length){
  const [key,value] = rev2KeysValues[j]
  console.log(key,value);
  
  j++;
}
