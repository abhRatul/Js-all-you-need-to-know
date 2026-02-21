// Abstraction মানে হলো জটিল কোডের ভিতরের কাজ লুকিয়ে শুধু দরকারি অংশ দেখানো।
// 👉 এতে কোড বোঝা ও ব্যবহার করা সহজ হয়।



// 🟢 1. Simple Example (Function দিয়ে abstraction)

function add(a,b) {
  return a + b;  // ভিতরে কিভাবে যোগ হচ্ছে, সেটা জানতে হবে না
}

console.log(add(3,6)); // তুমি শুধু ফাংশনটা ব্যবহার করছো


// 🟡 2. Medium Example (Object দিয়ে abstraction)

const car = {
  startEngine(){
    console.log('Engine Started....');
  },
  drive(){
    this.startEngine();
    console.log('Car is moving');
  }
}

car.drive()



// drive() এর ভিতরে কীভাবে ইঞ্জিন চালু হয়, সেটা জানার দরকার নেই।
// তুমি শুধু “drive” বললেই সব কাজ হয়ে যায়।



