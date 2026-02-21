// Closure = যখন কোনো inner function বাইরের ফাংশনের ভ্যারিয়েবল মনে রাখে, এমনকি বাইরের ফাংশন শেষ হয়ে যাওয়ার পরেও।


function createCounter() {
    let counter = 0; // private variable

    return function() {
        counter++;
        console.log(counter);
    };
}

const myCounter = createCounter();

myCounter(); // 1
myCounter(); // 2
myCounter(); // 3