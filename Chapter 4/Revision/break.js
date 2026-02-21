while(true){
  let random_number = Math.floor(Math.random() * 10 + 1);
  if(random_number === 5){
    console.log('Success : ', random_number);
    break;
  } else {
    console.log('Failed');
  }
}