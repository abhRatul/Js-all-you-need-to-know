// find() এবং findIndex() Function in JavaScript

// দুটোই array methods, এবং কাজ করে callback function এর মাধ্যমে।
// দুটোরই উদ্দেশ্য হচ্ছে:

// 👉 একটা array থেকে প্রথম matching element খুঁজে বের করা।





var arr1 = [1,2,3,4,5,6,7,8,9,10];



var result1 = arr1.find(function(value){
  return value === 3;
})

console.log(result1);


var result2 = arr1.findIndex(function(value){
  return value === 2;
})

console.log(result2);




// Example - Custom Find Function 


function customFind(arr,cb){
  for(var i = 0; i < arr.length; i++) {
    if (cb(arr[i])){
      return arr[i]
    }
  }
}



var result3 = customFind(arr1, function(value){
  return value === 10;
})


console.log(result3);


