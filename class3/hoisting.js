// hoisting in javascript moves all the declarations to the top of the scope before executing the code.

// console.log(name)
// var name = "venkat";


// // behind the screens
// var name;
// console.log(name); //initial value becomes undefined
// name = "venkat";

console.log(city)
let city = "bangalore"
// let is also hoisted but it sayts inside TDZ utnil the initializion , 
// accessing before the declartion causes in an error



// in javascript, function declartion will be hoisted

// greet(); //function call

// function greet(){ //function declaration or definition 
//     console.log("hi hello, venkat this side")
// }

// var greet; 
// greet(); //error
// greet = function() { //function expression, assiging the function to the variable 
//      console.log("hi hello, venkat this side")
// }

// //var will hoisted



// let, var, const..  hoisted

// var => initival undefined... access before the declaration 
// let => unititiled -> we cant access beofre the declaration
// const => unititiled -> we cant access beofre the declaration


add();
sub();
division()




function add(){

}
add()
function sub() {

}

sub()
function div(){

}
div()