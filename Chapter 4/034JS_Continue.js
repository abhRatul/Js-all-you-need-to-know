// continue মানে হলো — এই লুপের বর্তমান ধাপটা বাদ দাও, পরের ধাপে যাও

// Example 1
for (var i = 0; i <= 20; i++) {
  if (i === 5 || i === 9 || i === 15) {
    continue;
  } else {
    console.log(i);
  }
}

// Example 2
for (var a = 1; a <= 50; a++) {
  if (a % 2 === 0 || a % 4 === 0 || a % 5 === 0) {
    continue;
  } else {
    console.log(a);
  }
}


console.log('--------------Revision 2 ----------------------');
// Example 3
for(let i = 0; i <= 10; i++){
  if(i === 3 || i % 2 != 0 ){
    continue;
  }
  console.log(i);
}

