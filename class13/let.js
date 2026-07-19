let name = "venkat";
console.log(name);

// reassign is allowed
let age = 20;
age = 30;
console.log(age)

// redeclaration is not allowed
let city = "chennai";
//let city = "bangalore"; //not possible in let
console.log(city)


// let is the block scope
if(true){
    let score = 100;
    console.log(score); //this is allowed
}
// console.log(score);

let ordetStatus = "pending";
console.log(ordetStatus);
ordetStatus = "shipped";
console.log(ordetStatus);
ordetStatus = "delivered";
console.log(ordetStatus)

function showData() {
    let z = 200;
    console.log(z)
}
showData();
console.log(z)