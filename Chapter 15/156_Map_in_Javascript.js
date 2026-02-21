/*
Notes
  - Map hosse javascript er emon ek dhoroner data structure jekhane key-value pair akare data rekha zay 
  - Map er key jekono type hote pare 
    - string 
    - number 
    - boolean 
    - object 
    - array 
    - function 
  - Map Mathods
    - set()   : value set kora 
    - get()   : value paoya
    - has()   : key ase kina check kora 
    - size    : map size dekha
    - delete(): value muse fela 
    - clear() : pura map clear kora
*/


// map syntax
let map = new Map([
  ['a',10],
  [true,'ratul'],
  [20,'age']
])
console.log(map); // Map(3) { 'a' => 10, true => 'ratul', 20 => 'age' }



// set()
map.set('wife','happy')
console.log(map); // Map(4) { 'a' => 10, true => 'ratul', 20 => 'age', 'wife' => 'happy' }

//get()
console.log(map.get(true)); // ratul

// has()
console.log(map.has('a')); // true

// size
console.log(map.size);

//delete()
map.delete(true);
console.log(map); // Map(3) { 'a' => 10, 20 => 'age', 'wife' => 'happy' }


// values(): Map er sokol value return kore 
console.log(map.values());  // [Map Iterator] { 10, 'age', 'happy' }

//keys(): Map er keys return kore 
console.log(map.keys()); // [Map Iterator] { 'a', 20, 'wife' }


// entries
console.log(map.entries()); // [Map Entries] { [ 'a', 10 ], [ 20, 'age' ], [ 'wife', 'happy' ] }


// for of loop 
// [k, v]: destructure syntax
for(let [k, v] of map) {
  console.log(k + ': ' + v); 
}






















/*

// Map syntax
let map = new Map([
  ['a',10],
  ['b',20],
  ['c',40]
])

console.log(map);

map.delete('c'); // delete c key-value pair 

console.log(map);

map.set('d',40);
console.log(map);


console.log(map.get('b'));
console.log(map.values());
console.log(map.keys());
console.log(map.entries());

for(let [k,v] of map){
  console.log(v,k);
}


map.forEach((v,k)=>{ // v = value, k = keys 
  console.log(k,v);
  
})

*/