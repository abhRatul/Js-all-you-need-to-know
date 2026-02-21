/*
Notes
  - Reverse array
    - Reverse()
    - Forloop
*/




// reverse method 
let arr1 = [1,2,3,4,5,6];
let arr2 = [...arr1].reverse(); // [...array] called spread operator

console.log(arr2);


let arr3 = [];

for(let i = arr1.length - 1; i >= 0; i--){
  arr3.push(arr1[i])
}
console.log(arr3);
