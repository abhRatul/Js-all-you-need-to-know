/*
Notes
# String-এর ভিতরে কিছু বিশেষ চিহ্ন, newline, tab, quote ইত্যাদি সরাসরি লিখলে সমস্যা হয়। এই বিশেষ জিনিসগুলোকে সঠিকভাবে দেখানোর জন্য Escape Notation ব্যবহার করা হয়।
# Escape Hoya mane holo, Backslash \ use kore bises ortho toiri kora 

*/





var str = 'This is a string'; 
console.log(str);

// ekhon amra str er value ta ke jodi => This is a 'string' ei vabe output e ante chai tahole amader escape charecter use korte hobe. 

// example
var str2 = 'This is a \'string\'';
// (\) - back slash er pore string er majhe je charecter pabe code setake skip korbe. thaole amra output pabo => This is a 'string'
console.log(str2);


// Ekhon amra jodi string er majhe theke new line create korte chai, tahole amra (\n) use korbo. (n) hosse new line
// example
var str3 = 'This is a \nstring'; console.log(str3);

// amra jodi string er majhe tab er moto faka space create korte chai, tahole (\t) use korbo. (t) hosse tab
// example
var str4 = 'This is a \tstring'; console.log(str4);

