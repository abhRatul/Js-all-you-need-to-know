/*
Notes 
  - Ekta array er majhe jodi ekadik array theke, tahole take bole multidimensional array
  - Amra Besir vag somoy 1 or 2 dimensional array niye kaj korbo 
*/





// one dimensional array
var oneDimensionArray = []

// two dimensional array 
var twoDimensionArray = [
  [],
  [],
  [],
  []
]

// three dimensional array
var threeDimensionalArray = [
  [
    [],
    [],
    []
  ]
]


// Basic 2D Multidimensional array 
let matrix = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
]

for (let i = 0; i < matrix.length; i++) {
  for(let j = 0; j < matrix[i].length; j++){
    console.log(matrix[i][j]);
  }
}






//Multidimensional array theke value neya 
console.log(matrix[0][0]); // 1

// Multidimensional array te value add kora 
matrix[0].push(4);
console.log(matrix[0]); // 1,2,3,4

// Nested loop diye sob value print kora 
for(let i=0; i<matrix.length; i++){
  for(let  j=0; j<matrix[i].length; j++){
    console.log(matrix[i][j]);
  }
}

// Object inside multidimensionl array 
let users = [
  [
    {name:'Ratul',age:20},
    {name:'Abu',age:30}
  ],
  [
    {name:'Raha',age:1},
    {name:'Happy',age:22}
  ]
]

console.log(users[1]);
console.log(users[1][0]);
console.log(users[1][0].name);



/*

// example
var arr = [
  [70, 75, 80, 85, 90],
  [95, 100, 105, 110, 115],
  [10, 15, 20, 25, 30, 35]
];

console.log(arr);

for(var i = 0; i < arr.length; i++) {
  // console.log(arr[i]);
  for(var j = 0; j < arr[i].length; j++){
    console.log(i + ' ' + j + ' ' +    arr[i][j]);
  }
}
*/