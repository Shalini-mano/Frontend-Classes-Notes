// let const var

var name = "venkat";
console.log(name);

// re declare allowed
var city = "chennai";
var city = "bangalore";
console.log(city)


// re assign is allowed
var age = 30;
age = 40;
console.log(age)

// function scope

function showData() {
    var message = "hello";
    console.log(message); //only here i can access
}
showData()
//console.log(message); //this is not allowed

// var is not the block scope 
if(true){
    var mobile = "oppo";
    console.log(mobile); // i can access inside
}
console.log(mobile); // i can access outside 




