// while loop is used when we want to repeat a block of code again and again 
// untill the conditions become false

// // while(condition) { //code}

// // check the condition, if ture, thne run code repeat untill it become


// let i = 6; //starting value
// while (i <= 5){ //condition
//     console.log(i); //print the number
//     i++; //increase value
// }

// let num = 5;
// while(num >=1){
//     console.log(num);
//     num--
// }



// do whle loop is used when we want to run the code at least one time, 
//even if the condition is false

// let i = 6;
// do {
//     console.log(i);
//     i++;
// } while( i <= 5)


//do while
let balance = 1000;
let choice = 1;

do {
    console.log("ATM menu Choose your account");
    choice--
} while(choice > 0)


let pin = 1234;
let enteredPin = 1111;
let attempts = 1;

while(enteredPin !== pin && attempts < 3){
    console.log("wrong pin, please renter your pin");
    enteredPin = 1234;
    attempts++
}
console.log("Login success ")