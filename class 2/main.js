// if else is decision making statement in javascript

// if(condition) {
// true code will execute
// } else {
//     // false else block
// }

// let age = 20;
// if(age >= 18){
//     console.log("eligible for vote")
// } else {
//     console.log("not eligible for vote")
// }

// let marks = 36;
// if(marks <= 18){
//     console.log("Pass")
// } else {
//     console.log("fail")
// }

// even number

let number = 9;

if(number % 2 === 0){
    console.log("Even number")
} else {
    console.log("ood number")
}


let balance  = 5000;
let withdraw = 3000;

if(balance >= withdraw){
    console.log("withdraw successful")
} else {
    console.log("insufficient balance")
}


// muliple conditions

let marks = 75;

if(marks >= 90){
    console.log("A grade")
} else if(marks >= 75){
    console.log("B grade")
} else if(marks >= 50){
    console.log("C grade")
} else {
    console.log("fail")
}


let age = 16;
let hasLicense = true;

if(age >= 18){
    if(hasLicense){
        console.log("Yes you can drive proceed")
    } else {
        console.log("need license")
    }
} else {
    console.log("not possible to enter ORR")
}


// biggest of three numbers

let x = 15;
let y = 45;
let z = 30;

if(x > y && x > z){
    console.log("X is the biggest")
} else if(y > x && y > z){
    console.log("Y is biggest")
} else {
    console.log("z is biggest")
}


let username = "admin"; //db
let password = "1234"; //db

if(username === "admin" && password === "1234"){
    console.log("login successfull")
} else {
    console.log("inalid login")
}

// nested if else

let ageCheck = 25;
let passport = true;
let visa = true;

if(ageCheck >= 18){
    if(passport){
        if(visa){
            console.log("can travel")
        } else {
            console.log("not possible")
        }
    } else {
        console.log("not possible")
    }
} else {
    console.log("not allowed")
}
