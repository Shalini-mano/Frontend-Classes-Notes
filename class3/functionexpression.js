
// function expression ...storing a function inside a variable 

// in javascript, function are treated as values, so we can assign them to the variables 

// const variablename = function(){

// }


const greet = function() {
    console.log("hello javascript")
}

greet()


//ex2
const add = function(a, b){
    return a + b;
}
console.log(add(10, 29))


const checkEvenODD = function(number){
    if(number % 2 === 0){
        return "Even Number"
    } else {
        return "ODD number"
    }
}

console.log(checkEvenODD(4));
console.log(checkEvenODD(7))


// 
const welcomeUser = function(name) {
    console.log("welcome " + name)
};

welcomeUser("venkat");
welcomeUser("ram")


// named function, we can also give a name to the function 
const greet1 = function() {

    console.log("HELLOOOO")
}
greet1()


