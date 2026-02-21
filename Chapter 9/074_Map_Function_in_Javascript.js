// 📌 map() Function কী?

// map() হলো array method, যা প্রতিটি element এর উপর function চালায়।

// এটি নতুন array return করে, যেখানে original array এর elements পরিবর্তিত বা transform করা হয়।

// মূল array অপরিবর্তিত থাকে।


// Example 1

const members = ["Taylor", "Donald", "Don", "Natasha", "Bobby"];

const announcements = members.map((member) => {
  return member + " joined the contest.";
});

console.log(announcements);





// Example 2 - Random Number Generate

var arr = [1, 2, 3];

var randomArray = arr.map(function(value){
  return Math.random() * 100;
 })

 console.log(randomArray);


//  Example 3 Squre Value

var sqrArr = arr.map(function(value){
  return value * value ;
})

console.log(sqrArr);


// Example 4 - Custom Array Map 

function map(arr){
  var newArr = []
  for(var i=0; i<arr.length; i++){
    var temp = arr[i] * arr[i] * arr[i]
    newArr.push(temp)
  }
  return newArr
}

console.log(map(arr));






// Example 5 - Array Map With Callback Function 

function cbMap(arr, cb){
  var newArr2 = []
  for(var i=0; i<arr.length; i++){
    var temp2 = cb(arr[i])
    newArr2.push(temp2)
  }
  return newArr2;
}


var fourxArray = cbMap(arr, function(value){
  return value * 4;
})

console.log(fourxArray); 


// example 6 
function cbFilter(arr,cb){
  let filArr = [];
  for( let i = 0; i < arr.length; i++) {
    if(cb(arr[i])) {
      filArr.push(cb(arr[i]));
    }
  }
  return filArr
}


function customFilter(value) {
  if(value % 5 === 0){
    return value
  }
}

let arr2 = [23,25,55,76,45,95,500];

let varFilArray = cbFilter(arr2,customFilter);
console.log(varFilArray);





