/*
Notes
  - Array Traversing
    - array er proti ti element eke eke ghure dekha, traverse kora 
    - array last index -  sob somoy array length theke 1 kom 
  - We can traverse array in multiple way 
    - for loop 
    - for of loop 
    - for each loop
    - while loop 
    - do while loop 
    - map - traverse + new array
*/


// for loop 
let arr = [1,2,3,4,5,6,7,8,9];
for(let i=0; i<arr.length; i++){
  console.log(arr[i]);
}

// for of loop
for(let item of arr){
  console.log(item);
}

// for each method 
arr.forEach((item)=>{
  console.log(item);
})

// while loop 
let i = 0;

while(i < arr.length){
  console.log(arr[i]);
  i++;
}


// do while loop 
let j = 0;
do {
  console.log(arr[j]);
  j++;
} while(j < arr.length)


  // map traverse + new aray 
let newArr = arr.map((item)=>{
  return item * 1
})

console.log(newArr);
