var createRect = function(width,height){
  return {
    height:height,
    width:width,

    draw:function(){
      console.log('I am rectangle');
      this.printProperties()
    },

    printProperties: function(){
      console.log('My width is ' + this.width);
      console.log('My Height is ' + this.height);
    }
  }
}



var rect1 = createRect(5,6);
rect1.draw()