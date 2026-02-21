/*
Notes 
  - Array er majhe jodi more than one array value hisebe thake, tahole take multidimensional array bole 
  - Amra besir vag somoy 1 or 2 dimensional array niye kaj korbo 

*/


// One dimensional array 
let arr1 = []

// Two dimensional array 
let arr2 = [
  [],
  [],
  [],
  []
]

// Three dimensional array 
let arr3 = [
  [
    [],
    [],
    []
  ]
]





// Basic Matrix 
let arr4 = [
  [1,2,3,4,5],
  [6,7,8,9,10],
  [11,12,13,14,15]
]



for(let i=0; i<arr4.length; i++){
  for(let j=0; j<arr4[i].length; j++){
    console.log(arr4[i][j]);
  }
}

