//  jekono object e symbol.iterator property jodi thake tahole sei object ke amra ierator use kore traverse korte parbo 
 let arr = [1, 2, 4, 6];

 console.log(arr[Symbol.iterator]);
 console.log('Str'[Symbol.iterator]);


 let itarator = arr[Symbol.iterator]();
 console.log(itarator.next());
 
 

//  Example 2

let str = "Abu Hurayra Ratul";

let strIterator = str[Symbol.iterator]();

console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());
console.log(strIterator.next());

 