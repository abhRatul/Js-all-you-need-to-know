/*
Notes 
  - Array Insert 
    - push
    - unshift
    - splice
  - array remove
    - pop 
    - shift
    - splice
  - array replace
    - sorasori index use kore 
    - splice
*/

  // - Array Insert 
let arr = [11,22,3,33,44,55,6,77,8,99];
arr.push(100); // last e insert hoy
console.log(arr);

arr.unshift(0); // first e insert hoy
console.log(arr);

arr.splice(0,0,'a','b');
console.log(arr);

// Array Remove
arr.pop(100);
console.log(arr);

arr.shift('a')
console.log(arr);


arr.splice(0,1);
console.log(arr);


// array replace
arr[0] = 'ratul';
console.log(arr);


arr.splice(0,1,'happy');
console.log(arr);






