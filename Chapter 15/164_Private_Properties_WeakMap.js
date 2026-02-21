/*
Notes
  - Weakmapuse kore class er private data 100% hide kora zay
  - Baire theke kew access korte parbe na
  - oldschool best private data technique
*/


// example
const _balance = new WeakMap();
class BankAccount {
  constructor(amount){
    _balance.set(this, amount);
  }
  deposit(amount) {
    _balance.set(this, _balance.get(this) + amount)
  }
  getBalance(){
    return _balance.get(this)
  }
}

const account = new BankAccount(1000);
account.deposit(10000)
console.log(account.getBalance());

