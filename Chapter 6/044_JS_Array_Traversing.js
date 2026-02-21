/*
Notes
  - Array Traversing অর্থ হলো — অ্যারের প্রতিটি উপাদান (element) একে একে ঘুরে দেখা বা ব্যবহার করা।
  - Array er Last (index), sob somoy array (length) theke 1 kom 
  - In javascript we can traverse array in multiple way - 
    - For Loop
    - For Of Loop
    - ForEach() Method 
    - While Loop
    - Do While Loop 
    - Map (Traverse + New Array)
*/


// For Loop Example 
let arrTraverseElement = [1,2,3,4,5,6,7,8,9];
for(let i = 0; i < arrTraverseElement.length; i++){
  console.log(arrTraverseElement[i]);
}


//For Of Loop 
for(let item of arrTraverseElement) {
  console.log(item);
}


// ForEach() Method 
arrTraverseElement.forEach( item =>{
  console.log(item);
})

// While loop Example 
let i = 0;
while( i < arrTraverseElement.length) {
console.log(arrTraverseElement[i]);
i++;
}


//Do While Loop Example
let j = 0;
do {
  console.log(arrTraverseElement[j], ' Do WHile loop');
  j++;
} while(j < arrTraverseElement.length)



// Map (Traverse + New Array)

let mapArray = [2,3,4,5];

let mapNewArray =  mapArray.map(function(n){
  return n * 2;
})

console.log(mapNewArray);







// All array number individual output
var arr = [1, 2, 3, 4, 5, 6, 7, 8]
for( let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}


// add 2 with every array value
for( let i = 0; i < arr.length; i++){
  arr[i] = arr[i] + 2
}
console.log(arr);


//  sum of the total array
var sum = 0;
for( let i = 0; i < arr.length; i++){
  sum = sum + arr[i]
}
console.log(sum);


// find even number from array 
for( let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    console.log(arr[i]);
  }
}


// New Example
var new_array = [12, 34, 56, 34, 78, 91, 25, 70, 57, 37];
console.log('-------------------------Show All Number ----------------------------------');
for(var a = 0; a < new_array.length; a++){
  console.log(new_array[a]);
}


// Find the even number
console.log('---------------------------Even Number-------------------------------------');
for(var a = 0; a < new_array.length; a++){
  if(new_array[a] % 2 === 0){
    console.log(new_array[a]);
  }
}


// Sum of the total array
console.log('------------------------------ Sum Of the total array -----------------------');
var new_sum = 0;
for(let i = 0; i < new_array.length; i++){
  new_sum = new_sum + new_array[i]
}
console.log(new_sum);







