/*
Notes
  - Promise হলো JavaScript-এর একটি অবজেক্ট, যা ভবিষ্যতে কোনো কাজ সম্পন্ন হবে (resolve) অথবা ব্যর্থ হবে (reject) — এই নিশ্চয়তা দেয়।
  - সহজ ভাষায় বললে 👉
    - এই কাজটা এখনই শেষ হয়নি, কিন্তু পরে হবে। শেষ হলে ফল দিবো, না হলে এরর দিবো।
  - কেন Promise দরকার?
    - JavaScript অনেক সময় asynchronous কাজ করে, যেমন:
      - API থেকে ডাটা আনা
      - setTimeout
      - ফাইল লোড করা
      - ডাটাবেস অপারেশন
  - Promise এর ৩টি State
    - Pending – কাজ চলছে (না resolve, না reject)
    - Fulfilled (Resolved) – কাজ সফলভাবে শেষ
    - Rejected – কাজ ব্যর্থ হয়েছে

*/



// Create a Promise
const myPromise = new Promise((resolve, reject)=>{
  let success = false;
  if(success){
    resolve('Promise Success');
  } else {
    reject('Promise Failed');
  }
})

// Promise Use 
myPromise
  .then(function(result){
    console.log(result);
  })
  .catch(function(error){
    console.log(error);
  })



//Promise with settimeout 
function getData(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve('Promise sucks success')
    },2000)
  })
} 

// getData()
//   .then(function(res){
//     console.log(res);
    
//   })

const data = await getData();
console.log(data);


