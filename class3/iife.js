// immediately invoked function expression -> IIFE
//FUNCTION WHICH IS CREATED WILL EXECUTES IMMEDIATELY AFTER THE CREATION 

// (function(){
// console.log("are you calling me")
// })()


//(function(){}) -> function expression 
// () => executes immediately

// IIFE used to exeucte the code immediatley run the initi code 

(function(name){
    console.log("Hello " + name)
})("venkat");

(function(a, b){
    console.log(a + b)
})(10, 20);

