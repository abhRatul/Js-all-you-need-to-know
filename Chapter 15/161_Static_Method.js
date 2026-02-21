/*
Notes 
  - Static method হলো class-এর মেথড, object-এর না
  - jesokol method use korar jonno amader class er instance create korte hoy na, like (new) sesob static method 
*/



// Static Method example 

class Person {
  constructor(name, age){
    this.name = name;
    this.age = age;
  }

  information(){
    console.log('This is a person class...');
  }

  static create(){
    console.log('This is person static method');
    let person = JSON.parse(str);
    return new Person(person.name, person.age)
  }
}



let str = '{"name":"Ratul","age":20}'

let p1 = Person.create(str);

console.log(p1.age);
console.log(p1 instanceof Person);
p1.information()


