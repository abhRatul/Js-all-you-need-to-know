// Constructor function 

function Person(name){
  this.name = name
}


var P1 = new Person('Ab Raha');
console.log(P1);

console.log(Object.getPrototypeOf(Person) === Object.getPrototypeOf(P1));
console.log(Object.getPrototypeOf(Person));
console.log(Object.getPrototypeOf(P1));

console.log(Person.prototype);

Person.prototype.extra = 'Fucka'



let a = {}

console.log(a);
Object.prototype.extra = 'Extra Added'





