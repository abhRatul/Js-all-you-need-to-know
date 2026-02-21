let family = {
  name: "Abu Ratul",
  wife: "Happy",
  child: "Raha",
  parent:{
    mother: 'Kanon',
    father: 'Monju'
  }
}




let {name,wife} = family
let {parent:{mother,father}} = family;

console.log(name,wife);

console.log(mother);


