// // Example 1

// var arr = [1,2,3,4,5,6,7,8];

// arr.forEach((value, index, ar) => {
//   console.log(value, index, ar);
// });



// // example array sum 

var arr2 = [1,2,3,4,5,6,7,8];
// var sum = 0;

// arr2.forEach(function(v,i,a){
//   sum = sum + v;
// })

// console.log(sum);



// example foreach with callback

function forEach(arr, cbFn){
  cbFn(arr)
}

forEach(arr2,function(value){
  for(var i=0; i < value.length; i++){
    console.log(value[i]); 
  }
})



