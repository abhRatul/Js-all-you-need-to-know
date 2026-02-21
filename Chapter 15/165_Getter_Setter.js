/*
Notes
  - Getter(get) & Setter(set)
      - Data read/write kora 
      - Private data access kora 
      - computed value return kora 
*/

// Example

const _balance = new WeakMap();
class BankAccount {
  constructor(amount){
    _balance.set(this, amount);
  }
  deposit(amount){
    _balance.set(this, _balance.get(this) + amount)
  }

  set balance(setamount){
    _balance.set(this, setamount)
  }

  get balance(){
    return _balance.get(this)
  }

  getBalance(){
    return _balance.get(this)
  }
}


const account = new BankAccount(69);

account.balance = 500

console.log(account.getBalance());
console.log(account.balance);



