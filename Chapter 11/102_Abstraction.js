// Abstraction মানে কী?

// 👉 Abstraction মানে হলো:
// অপ্রয়োজনীয় জিনিস লুকিয়ে রেখে শুধুমাত্র দরকারি তথ্য বা কাজ ইউজারকে দেখানো।

// অর্থাৎ,
// ➡ ভেতরের জটিলতা (implementation details) ইউজার জানবে না,
// ➡ ইউজার শুধু দরকারি method ব্যবহার করবে।


// উদাহরণ (বাস্তব জীবনের):

// ধরো তুমি মোবাইলে একটা ছবি তুলছো।
// তুমি শুধু “Camera Button” চাপছো —
// কিন্তু ভেতরে সেন্সর, লেন্স, সফটওয়্যার কত কাজ করছে, তুমি জানো না।

// 🧠 এটাই Abstraction —
// অভ্যন্তরীণ জটিল কাজ লুকানো, ইউজারের সামনে শুধু দরকারি interface রাখা।



// Why Abstraction?

// ✅ কোড সহজ এবং পরিষ্কার হয়
// ✅ নিরাপত্তা (security) ও modularity বাড়ে
// ✅ কম ভুল হয়
// ✅ সহজে maintain করা যায়


// JavaScript-এ Abstraction কীভাবে করা হয়?

// JavaScript-এ সরাসরি “abstract class” বা “interface” নেই (যেমন Java বা C#-এ আছে)।
// কিন্তু abstraction করা যায় class, private property, এবং method ব্যবহার করে।