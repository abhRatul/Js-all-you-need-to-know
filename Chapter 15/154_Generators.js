// Jekono kichuke itarator banano generator er kaj 

// example

let obj = {
  start: 1,
  end: 5,
  [Symbol.iterator]: function* (){
    let currentValue = this.start;
    while(currentValue <= this.end){
      yield currentValue++
    }
  }
}



for(let v of obj){
  console.log(v);
}


let obj1stIterator = obj[Symbol.iterator]();

console.log(obj1stIterator.next());
console.log(obj1stIterator.next());
console.log(obj1stIterator.next());
console.log(obj1stIterator.next());




// example 2

let arr = [1,2,3,4,6]

function* generate(collection){
  for( let i = 0; i < collection.length; i++){
    yield collection[i]
  }
}




let it = generate(arr);

console.log(it.next());

