/*
Notes 
  - search value in an array
    - includes()
    - indexOf()
    - find(callback)
    - findIndex(callback)
*/

let arr = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(arr.includes(5)); // return boolean value
console.log(arr.indexOf(3)); // return the matching number index

let found = arr.find(function (item) {
  return item == 1;
})

console.log(found);



const inventory = [
  {
    name: 'Apples', quantity: 2
  },
  {
    name: 'Bannana', quantity: 5
  },
  {
    name: 'Mango', quantity: 50
  },
  {
    name: 'Gauva', quantity: 14
  }
]


function isMango(fruit){
  return fruit.name == 'Mango'
}

console.log(inventory.find(isMango));



console.log(inventory.findIndex(isMango));






