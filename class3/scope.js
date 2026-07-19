
// let value = 100; //global variable 

// function showValue() {
//     console.log(value); //
// }
// showValue(); 
// console.log(value)
// 100 is declared outside the function, so it becomes a global variable and accessible anywhere



// function scope... varaibles declared inside the function can only be accessd inisde that function 

function studentDetails(){
    let studentName = "venkat"; // any variable declared inside the function or block is called as local varaible 
    console.log(studentName)
}
studentDetails()
console.log(studentName)

// studentName exists only inside the studentDetails(), outside the function it cannot be accessed


// block scope
// varibles declared using let and const inside { } are block scoped  {   }. .if block, for loop, while loop, switch 

// if(true){
//     let city = "bangalore";
//     console.log(city)
// }

// console.log(city)

// {
//     const pi = 3.14; 
//     console.log(pi)
// }
// console.log(pi)


// if(true){
//     var course = "frontend"; // var ignores the block scope, it is the function scoped 
// }
// console.log(course)



// lexcial scope, or closure... inner function can access varibales from the outer functions... javascript decides scope based on where functions are written in the code

function outerFunction() {
    let outerVariable = "i am outer";
    function innerFunction(){
        console.log(outerVariable)
    }
    innerFunction()
}
outerFunction()

// innerFucntion can access the variables of outerFunction..lexical scope 


let country = "india";

function first() {
    let state = "Karnataka";

    function second() {
        let city = "bangalore";
        console.log(country)
        console.log(state)
        console.log(city)

    }
    second()
}
first()