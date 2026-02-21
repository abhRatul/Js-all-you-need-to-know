
/*
Notes
  - Array Insert - Array te data jog kora 
    - Push()   : sese jog kore 
    - Unshift(): surute jog kore 
    - splice() : jekono position e insert 
      - splice(index,koyta element remove hobe, add element)
  - Array Remove - Data Muse fela 
    - Pop()   : Seser Item Remove
    - Shift() : Prothom Item Remove
    - Splice(): Jekono index remove
  - Array Replace - Data Bodlano 
    - sorasori index use kore 
    - Splice(): insert/remove/replace
*/


/*
  Array Insert
*/

let insertArray = [1,2,3,4,5];
insertArray.push(20);
insertArray.unshift(30);
insertArray.splice(2,0,11,22)
console.log(insertArray);

/*
  Array Remove
*/

insertArray.pop();
console.log(insertArray);
insertArray.shift();
console.log(insertArray);
insertArray.splice(0,1)
console.log(insertArray);


/*
  Array Replace
*/

insertArray[0] = 'ab'
console.log(insertArray);
insertArray.splice(0,1,'xx')
console.log(insertArray);













/*

// Insert and Remove Array

var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// insert 100 to index 3

arr[3] = 100; // 1,2,3,100,4,5,6,7,8,9
console.log(arr);



arr.push(19)
// push method e array te sobar ses index e value add hoy
console.log(arr); // 1,2,3,100,4,5,6,7,8,9,19

arr.unshift(111);
// unshift method e array te sobar first e value add hoy
console.log(arr); // 111,1,2,3,100,4,5,6,7,8,9,19

// Splice Method

// array.splice(start, deleteCount, item1, item2, ...);

arr.splice(2,5,2002,2004)

console.log(arr); //   111, 1, 2002, 2004, 7, 8,    9,   19





console.log('-----------------------New Work-------------------------------');


var new_family_arr = ['Abu ratul', 'happy'];

new_family_arr[2] = 'Raha'

console.log(new_family_arr);

new_family_arr.push('Rahima')

console.log(new_family_arr);

new_family_arr.unshift('Manju');
console.log(new_family_arr);






*/








