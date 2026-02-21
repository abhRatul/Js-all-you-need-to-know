/* 
Notes
 - length holo string er mot okkhor er sonkha janar jonno beborito ekti property 
 - length suru hoy 1 theke
 - Index count hoy 0 theke
*/


// example 1
var a = 'Abu Huraira Ratul';
console.log(a.length);


let length = 0;
while(true){
  if (a.charAt(length) == ' ' ){
    break;
  } else {
    console.log(a.charAt(length) + ' ' + length);
    length++;
  }
}

let m = 'Hadiya Tun Tahira Happy'
let c = 'Zainab Binte Abu Huraira Raha'

console.log(m.length, c.length);


// example 2
let b = 'Zainab Binte Abu Huraira'
let length2 = 0;

while(true){
  if(b.charAt(length2) === 'A'){
    break;
  } else {
    console.log(b.charAt(length2) + ' ' + length2);
    length2++ 
  }
}





