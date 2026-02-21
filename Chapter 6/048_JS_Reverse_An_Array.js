/*
Notes 
  - Javascript kono array reverse korar sob theke sohoj upay holo reverse() method 
  - Manual forloop system
*/

//reverse method 
let arr1 = [1,2,3,4,5,6,7];

let reversedArr = [...arr1].reverse();
console.log(reversedArr);


// Manual method 
let manualArr = [];
for(let i = arr1.length - 1; i > -1; i--){
  manualArr.push(arr1[i])
}
console.log(manualArr);







// How to reverse an array
var arr = [3, 6, 8, 9, 15, 98, 45, 67, 99];
for( var i = 0; i < (arr.length / 2); i++){
  var temp = arr[i];
  arr[i] = arr[arr.length - 1 - i]
  arr[arr.length - 1 - i] = temp
}
console.log(arr);






// New Example
var new_array = [1,2,3,4,5,6,7,8,9,10,11];
for(var i=0; i<(new_array.length/2); i++){
  var temp = new_array[i];
  new_array[i] = new_array[new_array.length - 1 - i]
  new_array[new_array.length - 1 - i] = temp
} 
console.log(new_array);

