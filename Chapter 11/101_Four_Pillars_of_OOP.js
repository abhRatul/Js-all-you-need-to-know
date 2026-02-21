// Four Pillars of Object-Oriented Programming



// Encapsulation (এনক্যাপসুলেশন)

// 👉 Definition:
// Encapsulation মানে হলো ডেটা (properties) এবং behavior (methods) কে একসাথে একটা object বা class এর মধ্যে বাঁধা রাখা।

// 🧠 এটি ডেটা প্রটেকশন দেয় — অর্থাৎ, বাইরের কেউ সরাসরি object-এর ভেতরের data manipulate করতে পারে না।

// ✅ Example:
class BankAccount {
  #balance = 0; // private property

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount();
acc.deposit(500);
console.log(acc.getBalance()); // 500
// console.log(acc.#balance); // ❌ Error — private property


// 🔸 এখানে #balance property private,
// অর্থাৎ বাইরে থেকে এক্সেস করা যাবে না — একে বলে Encapsulation।

// 🔹 ২️⃣ Abstraction (অ্যাবস্ট্রাকশন)

// 👉 Definition:
// Abstraction মানে হলো অপ্রয়োজনীয় জিনিস লুকিয়ে রাখা এবং
// শুধু দরকারি জিনিস ব্যবহার করা।

// 🧠 এতে কোড clean ও সহজবোধ্য হয়।

// ✅ Example:
class CoffeeMachine {
  start() {
    console.log("Starting machine...");
  }

  grindBeans() {
    console.log("Grinding coffee beans...");
  }

  brewCoffee() {
    console.log("Brewing coffee...");
  }

  makeCoffee() {
    this.start();
    this.grindBeans();
    this.brewCoffee();
    console.log("Your coffee is ready!");
  }
}

const machine = new CoffeeMachine();
machine.makeCoffee(); // User only calls one function


// 🔸 এখানে ইউজার শুধু makeCoffee() কল করছে —
// কিন্তু ভেতরে কত কাজ হচ্ছে, সেটা জানার দরকার নেই।
// এই প্রক্রিয়াটাই হলো Abstraction।

// 🔹 ৩️⃣ Inheritance (ইনহেরিটেন্স)

// 👉 Definition:
// Inheritance মানে হলো একটা class অন্য class-এর property ও method উত্তরাধিকার সূত্রে পায়।

// 🧠 এতে কোড পুনঃব্যবহারযোগ্য (reusable) হয় এবং বারবার লেখার দরকার পড়ে না।

// ✅ Example:
class Animal {
  eat() {
    console.log("Eating...");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Barking...");
  }
}

const dog = new Dog();
dog.eat();  // Inherited from Animal
dog.bark(); // Own method


// 🔸 এখানে Dog class Animal থেকে inherit করেছে,
// তাই Dog এর কাছে eat() methodও পাওয়া যাচ্ছে।

// 🔹 ৪️⃣ Polymorphism (পলিমরফিজম)

// 👉 Definition:
// Polymorphism মানে — একই নামের method, কিন্তু ভিন্ন ভিন্ন আচরণ।
// (“Poly” = many, “morphism” = forms)

// 🧠 মানে একই method name থেকে আলাদা আলাদা ফলাফল পাওয়া যায়।

// ✅ Example:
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

const animals = [new Dog(), new Cat(), new Animal()];

animals.forEach(animal => {
  animal.speak();
});


// Output:

// Dog barks
// Cat meows
// Animal makes a sound


// 🔸 এখানে speak() একই নামের method হলেও,
// প্রত্যেকটা class অনুযায়ী আলাদা কাজ করছে —
// এটাই Polymorphism।


// | Pillar            | বাংলা নাম                | কাজ                      |
// | ----------------- | ------------------------ | ------------------------ |
// | **Encapsulation** | ঘেরার মধ্যে রাখা         | Data protect করা         |
// | **Abstraction**   | অপ্রয়োজনীয় অংশ লুকানো    | কোড সহজ করা              |
// | **Inheritance**   | উত্তরাধিকার সূত্রে পাওয়া | কোড পুনঃব্যবহারযোগ্য করা |
// | **Polymorphism**  | একাধিক রূপ               | একই কাজ, ভিন্ন আচরণ      |



