// Basic Level er itarator

const arr = [1, 2, 3];

for(let i = 0; i < arr.length; i++){
  console.log(arr[i]);
}

// Itarator use korar jonno object ke itrable hote hoy
// Iterator হচ্ছে এমন একটা মেশিন, যা তোমাকে একটা collection (যেমন array, string ইত্যাদি) থেকে একটা করে value “next” আকারে দেয়।

// Example

function createIterator(collection){
  let i = 0
  return {
    next() {
      return {
        done: i >= collection.length,
        value: collection[i++]
      }
    }
  }
}


let  iterate = createIterator(arr)
console.log(iterate.next());
console.log(iterate.next());
console.log(iterate.next());
console.log(iterate.next());

