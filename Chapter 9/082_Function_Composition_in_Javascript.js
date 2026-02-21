// Function Composition মানে হচ্ছে —
// একাধিক ছোট ফাংশনকে এমনভাবে মিলিয়ে ব্যবহার করা,
// যাতে একটা ফাংশনের output আরেকটা ফাংশনের input হিসেবে কাজ করে।

// 👉 সহজভাবে বললে:

// “একটা ফাংশনের ফলাফল (output) আরেকটা ফাংশনের ইনপুট (input) হয়ে যায়।”


function print(input) {
  console.log(input);
}

function multiplyByFive(n){
  return n * 5;
}


function add(a,b){
  return a + b;
}

print(multiplyByFive(add(5,5)))
