/*
Notes
  - Javascript search value in an array
    - Method
      - includes() : Value ase ki na check kore. True/False return kore 
      - indexOf()  : Value kon index a ase check kore 
      - find()     : Condition mile gele prothom je element pabe seta return korbe
      - findIndex(): Mil paoya element er index dey
*/


// Manual Searching
let searchArr = [1,2,3,4,5,6,7,8];
let find = 55;
let isFound = false;

for(let i = 0; i < searchArr.length; i++){
  if(searchArr[i] === find){
    console.log('Data Found at index ' + i);
    isFound = true
    break
  } else {

  }
}


if (!isFound) {
  console.log('Data Not Found');
}



/*
var arr = [55, 44, 1, 4, 66, 450, 78, 94, 100, 45, 70];
var find = 450;
var isFound = false;
for(var i  = 0; i < arr.length; i++) {
  if(arr[i] === find){
    console.log('Data found at index ' + i);
    isFound = true;
    break;
  } else {
    // console.log('Data Not Found');
  }
}

if (!isFound) {
  console.log('Data is not Found');
}



// String Found example
var family = ['ratul', 'abu', 'hadia', 'happy', 'raha'];

var is_found = false;

for(var i = 0; i < family.length; i++){
  if(family[i] === 'abu'){
    console.log('Data foutnd at index ' + i );
    is_found = true
    break;
  } else {
    console.log('Data Not Found');
  }
}

*/



