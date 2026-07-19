// HOF => Higher order function in javascript 

// hOF is the function takes another function as an arugment or, retrun a function 


function greetUser(name, hof){
    console.log("Hello " + name);
    // call the function 
    hof()
}

// function 
function sayHello() {
    console.log(" how are you ")
}

function movieMessage() {
    console.log("lets go the movie ")
}

greetUser("ram", sayHello); // passing a function as arument 
greetUser("venkat", movieMessage); 

