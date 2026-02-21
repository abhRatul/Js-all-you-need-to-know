var n = 5;

for(var i = 1; i <= n; i++){ 
  var result = ' ';
  for(var j = 1; j <= i; j++){
    result = result + j + ' '
  }
  console.log(result);
  
}

// '' 1 ''
// '' 1 '' 2 ''
// '' 1 '' 






for(var a = 1; a <= n; a++){
  var result_2 = ' ';
  for(var b = 1; b <= n; b++){
    result_2 = result_2 + '* '
  }
  console.log(result_2);
  
}




for (var i = 1; i <= n; i++) {
  var result = ' ';
  for(var j=1; j<=i; j++){
    result = result + ' * '
  }
  console.log(result);
  
}



for(var i = 1; i<=n; i++){
  var resultt = ' ';
  var k = n;
  for(var j=1; j<=k; j++){
    resultt = resultt + '# '
  }
  n = n - 1
  console.log(k);
  console.log(resultt);
  
}








// Step-by-Step Execution:

// var n = 5;
// 👉 এখানে আমরা একটি ভেরিয়েবল n ডিক্লেয়ার করছি এবং সেটিতে 5 ভ্যালু দিচ্ছি।
// এটি বলে দিচ্ছে যে আমাদের মূল loop i = 1 থেকে i = 5 পর্যন্ত চলবে।




// for(var i = 1; i <= n; i++)
// এই loop টা ৫ বার চলবে কারণ i এর মান ১ থেকে শুরু হয়ে n মানে ৫ পর্যন্ত যাবে।



// Loop 1: i = 1
// var result = ' ';
// 👉 আমরা result নামক স্ট্রিং ভেরিয়েবল তৈরি করলাম যার শুরুতে একটি space আছে।

// for(var j = 1; j <= i; j++)
// 👉 এখন j = 1 থেকে i = 1 পর্যন্ত loop চলবে।

// result = result + j + ' ';
// 🔹 result = ' ' + 1 + ' '
// 🔹 result = ' 1 '

// console.log(result);
// 🖨️ আউটপুট: ' 1 '



// Loop 2: i = 2
// result = ' ';
// Inner loop: j = 1 to 2
// result = ' ' + 1 + ' ' → ' 1 '

// result = ' 1 ' + 2 + ' ' → ' 1 2 '

// Output:
// 🖨️ ' 1 2 '



// Loop 3: i = 3
// Inner loop: j = 1 to 3
// ' ' + 1 + ' ' → ' 1 '

// ' 1 ' + 2 + ' ' → ' 1 2 '

// ' 1 2 ' + 3 + ' ' → ' 1 2 3 '

// Output:
// 🖨️ ' 1 2 3 '





// Loop 4: i = 4
// Inner loop: j = 1 to 4
// → Output: ' 1 2 3 4 '





// ⭕ Loop 5: i = 5
// Inner loop: j = 1 to 5
// → Output: ' 1 2 3 4 5 '


// Final Output:

//  1 
//  1 2 
//  1 2 3 
//  1 2 3 4 
//  1 2 3 4 5 



// সারাংশ:
// বাইরের for loop হচ্ছে কতটা লাইন হবে তা নিয়ন্ত্রণ করে।

// ভিতরের for loop প্রতিটা লাইনে কতটা সংখ্যা থাকবে তা নিয়ন্ত্রণ করে।

// result এর মধ্যে প্রতি লাইনে সংখ্যা যোগ হচ্ছে এবং console.log করে সেই লাইন প্রিন্ট হচ্ছে।


console.log('-----------------Revision 2-------------------');


let n2 = 10;

for( let i = 0; i <= n2; i++){
  let result = ''
  for(let j = 0; j <= i; j++){
      result = result + j + ' '
  }
  console.log(result);
}


// example 2

for(let i = 0; i <= n2; i++){
  let result = ''
  for(let j = 0; j <= n2 - i; j++){
    result = result + j + ' '
  }
  console.log(result);
}