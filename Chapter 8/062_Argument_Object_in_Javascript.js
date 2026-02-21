// Function Parameter 👉 যখন তুমি একটা function বানাও, তখন function এর ভিতরে যে ভেরিয়েবল লিখে রাখো (input নেওয়ার জন্য), তাকে বলে parameter।

// Function Argument 👉 যখন তুমি function কল করো (ডাক দাও), তখন আসল যে মান (value) পাঠাও parameter এর জায়গায়, তাকে বলে argument।


function test(a,b,c){ // abc hosse parameter
  console.log(arguments);
}

test(11,22,33) // 112233 hosse argument

// এখানে arguments হলো একটা array-like object (পুরোপুরি array না, তবে array এর মতো আচরণ করে)।

// 👉 এটা স্বয়ংক্রিয়ভাবে প্রতিটি function এর ভিতরে পাওয়া যায় (except arrow function)।
// 👉 এর মধ্যে ওই function এ কল করার সময় যতগুলো argument পাঠানো হয়েছে, সবগুলো ভ্যালু থাকে।


// Arguments Loop Example 

function argumentsLoop(){
  for(var i = 0; i < arguments.length; i++){
    console.log(arguments[i]);
    
  }
}


argumentsLoop('a','b','c')



// Arguments Add Function 

function argumentsAdd (){
  var sum = 0;
  for(var j = 0; j < arguments.length; j++) {
    sum = sum + arguments[j];
    console.log(sum);
  }
}



argumentsAdd(1,2,3)



console.log('------------Revision 1-----------------------');

function argument_parameter(a,b,c){
  console.log(arguments);
}

argument_parameter(999,111,222)


//arguments loop example

function revision_arguments_loop(){
  for(var i=0; i<arguments.length; i++){
    console.log(arguments[i]);
  }
}

revision_arguments_loop(1,2,3,4,5,6,7,8,9,0)



// Arguments even odd

function arguments_even_odd(){
  for(var i=0; i<arguments.length; i++){
    if(arguments[i] % 2 === 0 ){
      console.log(arguments[i] + ' even number');
    } else {
      console.log(arguments[i] + ' odd number');
    }
  }
}

arguments_even_odd(34,87,456,86,23,5,26,75,67,88,432,464,5678)

