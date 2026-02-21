// 📌 Filter Function কী?

// filter() হলো Array method।

// এটা প্রতিটি element এর উপর function চালায়।

// যেখানে function true return করে → সেই element নতুন array তে যায়।

// যেখানে function false return করে → সেই element বাদ পড়ে।

// Original array পরিবর্তন হয় না।

var arr = [2,44,56,76,89,34,53,67,82,36]

var filterArr = arr.filter(function(value){
  return value % 2 === 0;
})

console.log(filterArr);

// Example 2 - custom filter method

function customfilter(arr){
  var newArray = []
  for(var i=0; i<arr.length; i++){
    if (arr[i] % 2 === 0) {
      newArray.push(arr[i])    
    }
  }
  return newArray
}

var filterArray = customfilter(arr);
console.log(filterArray);


