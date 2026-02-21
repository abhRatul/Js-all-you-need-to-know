var rect = {
  //properties
  width:10,
  height:20,

  //method 
  draw: function(){
    console.log('I am retangle');
    console.log('My width is ' + this.width);
    console.log('My Height is ' + this.height);
    // why use this ?
    // This = rect
    //this.width = rect.width 
    // আমরা this ব্যবহার করি যাতে function-এর ভিতর থেকে নিজের object-এর property ও method সহজে access করা যায়।
  }
}