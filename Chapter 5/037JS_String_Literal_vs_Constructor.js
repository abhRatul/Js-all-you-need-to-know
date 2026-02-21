/* 

Notes
1) Double Quotes, Single quotes, Backtics diye String create korle take bole string literal ("text",'text',`text`)
2) Literal diye create kora string primitive string, eta bohul beborito
3) Jokhon amra (new String) use kore string create kori, tokhon take bole string constructor. evabe string create korle tokhon seta object hoye jay

----------constructor--------------
# Amra kokhon String Constructor use korbo ?
=> Jokhon kono type theke kono data string e convert korte jabo, tokhon amra string constructor use korbo 

# String Constructor chara, amra value r sathe string jog kore, string e convert korte pari, tachara toString method use koreo convert korte pari

*/
var str = 'Something';
var str2 = String('Something');
console.log(str);


// example
var n = 10;
console.log(n);

var n2String = String(n);
console.log(n2String);

// String Literal
var name = 'Abh Huraira Ratul'
var wife = 'Hadiya Tun Tahira Happy'
var child = 'Zainab Binte Abu Huraira Raha'

function family() {
  console.log('My name is ' + name + '. My wife name is ' + wife + '. Our child name is ' + child);
}

family()


// String Constructor 
var age = 28;
var string_age = String(age);
console.log(typeof age, typeof string_age);


