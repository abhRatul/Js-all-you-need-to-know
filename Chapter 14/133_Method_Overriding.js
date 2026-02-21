
// simplify the code with extend function 
// p = Base Object 
// c = Child Object 
function extend(p,c){
  c.prototype = Object.create(p.prototype);
  c.prototype.constructor = c
}




// Base Object
function Parent(mother,father){
  this.mother = mother,
  this.father = father
}


// Setup a prototype method on base object 
Parent.prototype.common = function(){
  console.log('I am common method on parent base object');
} 

// Child Object 
function Child1(name, mother, father){
  Parent.call(this, mother, father)
  this.name = name
}


// this code inherit the parent prototype method inside child prototype 
// Child1.prototype = Object.create(Parent.prototype);
// Child1.prototype.constructor = Child1 

// to shorten the avobe code we use extend function 
extend(Parent,Child1)


function Child2(name, mother, father){
  Parent.call(this, mother, father)
  this.name = name
}


// this code inherit the parent prototype method inside child prototype 
// Child2.prototype = Object.create(Parent.prototype);
// Child2.prototype.constructor = Child2


// to shorten the avobe code we use extend function 
extend(Parent,Child2)


var p = new Parent('Rahima', 'Monju');
var c1 = new Child1('Ratul','Rahima', 'Monju')
var c2 = new Child1('Apple','Rahima', 'Monju')


