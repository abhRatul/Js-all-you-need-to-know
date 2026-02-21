/*
Notes
  - length suru hoy 1 theke
  - index suru hoy 0 theke
*/

let a = 'abu huraira ratul';
console.log(a.length);

let length = 0;
while(true){
  if(a.charAt(length) == ' '){
    break
  } else {
    console.log(a.charAt(length) + ' ' + length); // a 0, b 1, u 2
    length++
  }
}
