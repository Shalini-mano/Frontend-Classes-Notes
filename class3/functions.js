// functions declarations is way to create the reusable block of code in javascript using the function keyword,
//  it allows us to write the code once and reuse it muliple times 

// function welcome(){
//     console.log("welcome here")
// }
// welcome(); 

function hello(name){
    console.log("Welcome " + name)
}
//function call...pass the value to display
hello("venkat");
hello("siva")
hello("balaji")
hello("sree")


// function with retrun value

function add(num1, num2){
    return num1 + num2
}
let result = add(10, 29);
console.log(result)


// even or odd number

function checkEvenorOdd(number) {
    
    if(number % 2 === 0){
        return "Even Number"
    } else {
        return "ODD number"
    }
}

console.log(checkEvenorOdd(10));
console.log(checkEvenorOdd(7))


// find the largest number

function findLargest(a, b){
    if(a > b){
        return a;
    } else {
        return b
    }
}

console.log(findLargest(50, 20))



// function with loop
function printNumbers() {
    for(let i = 1; i<=5; i++){
        console.log(i)
    }
}
printNumbers()


// function calling another function 

function greet(name){
    return "Hello " + name;
}

function displayMessage(){
    let message = greet("Ram");
    console.log(message)
}

displayMessage()

// function with default parameters

function muliply(a = 1, b = 5){
    return a + b;
}
console.log(muliply(10, 2))
console.log(muliply())


function valiateLogin(useraname, password){

    if(useraname === "admin" && password === "1234") {
        return "Login Successful";

    } else {
        return "Invalid Credentials"
    }
}

console.log(valiateLogin("admin", "1234"));
console.log(valiateLogin("venkat", "1111"))