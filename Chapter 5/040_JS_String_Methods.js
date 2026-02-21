/*
Javascript String Method 
#length - string er doirgo dekhay
#toUpperCase()/toLowerCase()
#trim() - suru ebong sese barti space remove kore
#slice(startIndex, endIndex) - string theke ongso kete ney - end index bad thake 
#substring(start,end) - Slice er motoi - sudhu negative index support kore na 
#inclues() - string er majhe kono word ase kina check kore - true,false return kore 
#split() - string ke vag kore array banay 
#replace(old,new) - prothom match houya word replace kore 
#startsWIth() - string ki sobdo diye suru hoyese check kore - true,false return kore 
#endsWith() - string ki sobdo diye ses hoyese check kore - truem false return kore 
#indexOf() - prothom bar kono kono letter ba word kothay paoya gelo tar index dey 
#repeat() - string ke bar bar repeat kore 
#charAt() - string er nirdisto index er character ber korar method 
*/


// length Example
let strLength = 'Abu Huraira Ratul';
console.log(strLength.length);

// toUpperCase()/toLowerCase() Example
console.log(strLength.toUpperCase());
console.log(strLength.toLowerCase());

//trim Example
let strTrim = '    Trim method er string     ';
console.log(strTrim);
console.log(strTrim.trim());

// Slice Example  
console.log(strLength.slice(0, 5));

//Substring example
console.log(strTrim.trim().substring(0, 4));

//includes example 
console.log(strLength.includes('Ra'));

//split example 
let strSplit = strLength.split(' ');
console.log(strSplit);
















