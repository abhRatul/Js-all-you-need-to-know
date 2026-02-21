/*
Notes 
  - Symbol create korle tar name unique hoy
  - Baire theke kew sohoje guess korte pare na 
  - Object e property hisebe symbol use korle - norma dot ba bracket  notation e access kora jay na
*/


// Example
const _balance = Symbol();
class BankAccount {
  constructor(ammount){
    this[_balance] = ammount; // provate data
  }
  deposit(amount){
    this[_balance] = this[_balance] + amount;
  }
  getBalence(){
    return this[_balance]
  }
}

const acc = new BankAccount(2000);
acc.deposit(500); // 18 number line money added to main balence
console.log(acc.getBalence());


// Symbol dara private data dekhar ekmatro upay - Object er sob symbol keys dekhte 
console.log(Object.getOwnPropertySymbols(acc));



/*
Notes
  - Symbol diye private method o kora jay 
*/


const _calculate = Symbol();
class MathBox {
  constructor(num){
    this.num = num;
  }
  [_calculate](){
    return this.num * 10;
  }
  result(){
    return this[_calculate]();
  }
}

const m = new MathBox(500);
console.log(m.result());




