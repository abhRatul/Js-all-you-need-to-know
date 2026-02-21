// 📌 Reduce Function কী?

// reduce() হলো Array method।

// এটি পুরো array কে একটা single value তে reduce (কম্প্রেস) করে।

// প্রতিটি element এর উপর callback function চালায় এবং একটা accumulator এ মান জমা করে রাখে।

// 📖 Syntax

// array.reduce(function(accumulator, currentValue, index, array) {
//   return newAccumulatorValue;
// }, initialValue);


// যদি initialValue না দিই

// reduce প্রথম element কে accumulator হিসেবে ধরে নেবে।

// তারপর loop শুরু হবে দ্বিতীয় element থেকে।

var arr1 = [1, 2, 3, 4, 5, 6];

var sum = arr1.reduce(function(previousValue, currentValue){
  return previousValue + currentValue;
})

console.log(sum);



// Custom reduce method 

function customReduceMethod(arr, cb, acc){
  for(var i=0; i<arr.length; i++){
    // console.log(arr[i]);
    acc = cb(acc , arr[i])
  }
  return acc
}



var sum = customReduceMethod(arr1, function(prev, next){
  return prev + next
},0)



console.log(sum);

customReduceMethod(arr1)


