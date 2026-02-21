var person = {
  name: "abh ratul"
}


console.log(person);
console.log(person.toString());

for(var i in person) {
  console.log(i);
}


console.log(Object.keys(person));

var descriptor = Object.getOwnPropertyDescriptor(person, 'name')
console.log(descriptor);


// value - property-র মান
// writable - মান পরিবর্তন করা যাবে কিনা
// enumerable - loop বা Object.keys() এ property দেখা যাবে কিনা
// configurable - delete বা descriptor পরিবর্তন করা যাবে কিনা


Object.defineProperty(person, 'name',{
  enumerable: false,
  writable: false,
  configurable: false
})


console.log(person);

person.name = 'Not change';
console.log(person);

delete person.name;

console.log(person);



// New example

var Newperson = {
  name: 'Abu Huraira Ratul'
}


console.log(Newperson);

console.log(Object.getPrototypeOf(Newperson));

console.log(Object.keys(Newperson));

var newDescriptor = Object.getOwnPropertyDescriptors(Newperson)
console.log(newDescriptor);


var newBaseObj = Object.getPrototypeOf(Newperson);
console.log(newBaseObj);

var descriptor2 = Object.getOwnPropertyDescriptor(newBaseObj, 'toString');
console.log(descriptor2);


Object.defineProperty(Newperson, 'name', {
  enumerable:false,
  configurable:false,
  writable:false
})

console.log(Newperson);



