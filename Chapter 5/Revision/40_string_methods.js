/*
String Methods
  - length - string length
  - toUppercase() - convert to uppercase
  - trim() - remove start-end space from string
  - slice(startIndex,endIndex) - string theke ongso kete ney - end index bad thake
  - substring(start,end) - Slice er motoi - negative index support kore na 
  - includes() - string er majhe kono charecter ase ki na, true false return kore 
  - split() - string vag kore array banay
  - replace(old,new) - First match word replace kore


*/

let nameString = 'Abu Huraira Ratul';
let nameStringTrim = '     Abu Huraira Ratul      ';
console.log(nameStringTrim.trim());
console.log(nameString.length);
console.log(nameString.toUpperCase());
console.log(nameString.slice(0,8));
console.log(nameString.substring(0,8));
console.log(nameString.includes('H'));
console.log(nameString.split(' '));
console.log(nameString.replace('Abu', 'Khan'));





