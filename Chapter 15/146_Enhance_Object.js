let a=10, b=20;

let obj = {
  a:a,
  b:b,
  print:function(){
    console.log(this.a, this.b);
  }
}


obj.print()


// Enhance Object 

let obj2 = {
  a,
  b,
  print(){
    console.log(a,b);
  }
}


obj2.print()