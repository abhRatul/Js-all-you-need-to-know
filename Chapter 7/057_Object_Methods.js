// ekahane amra object er method gulu dekhbo

var obj = {
  x: 50,
  y: 60,
  z: 70
}


console.log(Object.keys(obj)); // object er keys return kore

console.log(Object.values(obj)); // object er value return kore

console.log(Object.entries(obj)); // object er key and value return kore, multidimensional array hisebe


var obj2 = obj;


console.log( 'Obj 2: ',  obj2);
console.log( 'Obj 1: ',  obj);

obj2.x = 111;

console.log( 'Obj 1: ',  obj);

// ei vabe object clone korle, ektar value change korle, arektar value change hoye zay

// method er maddhome eta amra khub sohojei korte pari 


var point1 = {
  a: 10, b: 20, c: 30
}


console.log('point 1', point1);


var point2 = Object.assign({}, point1);

console.log(point2);

point2.a = 'change'

console.log('point 2', point2);
console.log('point 1', point1);



console.log('------------------------revision 1-----------------------------');

console.log('-----------------object method-----------------');

var object_keys_method = {
  name: 'ratul', age:27, hobby:'coding'
}

// Show object keys
console.log(Object.keys(object_keys_method));

//Show object values
console.log(Object.values(object_keys_method));

//SHow object kay,value as multidimensional array
console.log(Object.entries(object_keys_method));

console.log('-----------------clone object-------------------------');

var parent_object = {
  a:20, b:30, c:40
}


var child_object = parent_object;

console.log(child_object);

parent_object.d = 50;

console.log(child_object);

// ei vabe object clone hoy na. ekta te change korle onno ta te change hoye zay
// method er sahajje amra khub sohoje clone korte pari

var clone_object = Object.assign({},parent_object);
console.log('----------------clone object---------------------');

parent_object.chage = 'change value';

console.log('clone object ', clone_object);
console.log('parent object ', parent_object);























