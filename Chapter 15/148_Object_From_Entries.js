let objectToArray = {
  name: 'Ratul',
  age: 30
}

let arr1 = Object.entries(objectToArray);


let arrayToObject = Object.fromEntries(arr1)
console.log(arrayToObject);
 



