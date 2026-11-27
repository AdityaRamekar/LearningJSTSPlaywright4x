console.log(greeting);

var greeting = "Hello";

console.log(greeting);

//Behind the scene:
//var greeting          <--hoisting with undefined
//console.log(greeting);<-- undefined
//greeting = "Hello"; <-- assignment stays in place
//console.log(greeting);<--"Hello!"
