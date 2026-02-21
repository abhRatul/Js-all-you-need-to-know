// Javascript e joto object ase, sob object er ekta property ase, zar name constructor property
// object er constructor hosse, je function use kore ei object create kora hoyese, sei function er reference


var factory = function(width,height){
  return{
    width:width,
    height:height,
    print: function(){
      console.log('I am factory');
      console.log('My width is ' + this.width);
      console.log('My height is ' + this.height);
    }
  }
}

var subFactory = factory(10,20);
subFactory.print()




var Cnstr = function(width,height){

    this.width = width
    this.height= height,
    this.print = function(){
      console.log('I am factory');
      console.log('My width is ' + this.width);
      console.log('My height is ' + this.height);
    }
}

var subCnstr = new Cnstr(10,20);
subCnstr.print()





// for factory function object works like textEmphasis: 

var obj = {}
var obj = new Object()

// jekono object create korar jonno ekta constructor dorkar