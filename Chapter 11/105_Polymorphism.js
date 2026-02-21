// Polymorphism মানে হলো — একই কাজ, কিন্তু ভিন্ন ভিন্ন রূপে সম্পন্ন করা।
// জাভাস্ক্রিপ্টে এটি মূলত method overriding ও method overloading (conceptually) এর মাধ্যমে দেখা যায়।

// 🔹 সহজভাবে ব্যাখ্যা:

// Polymorphism শব্দটা এসেছে দুইটা অংশ থেকে —
// Poly = অনেক
// Morph = রূপ

// মানে, একটি ফাংশন বা মেথড বিভিন্ন অবজেক্ট অনুযায়ী ভিন্নভাবে আচরণ করতে পারে — এটাই Polymorphism।

// 🧩 উদাহরণ:
class Animal {
  speak() {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Dog barks");
  }
}

class Cat extends Animal {
  speak() {
    console.log("Cat meows");
  }
}

const animals = [new Animal(), new Dog(), new Cat()];

animals.forEach(animal => {
  animal.speak(); // একই মেথড, কিন্তু আলাদা আচরণ
});

// ⚙️ আউটপুট:
// Animal makes a sound
// Dog barks
// Cat meows


// 👉 এখানে speak() মেথড সব ক্লাসেই একই নামে আছে, কিন্তু প্রতিটি ক্লাস আলাদা রূপে কাজ করছে — এটাই Polymorphism।