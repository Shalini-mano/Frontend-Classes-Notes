// Data types define what kind of value a variable can store

// used to store the text data
let name:string = "venkat";
// name = 100;
console.log(name)

let productName: string = "laptop";
console.log(productName)

let city :string = "bangalore";
console.log(city)

//number... used to store the intergers and decimal values 

let marks: number = 95;
console.log(marks)

let price: number = 6500;
console.log(price)


let temperature: number = 36.5;
console.log(temperature)

// boolean value..used to store true or false

let isLoggedIn:boolean = true;
console.log(isLoggedIn);

let payementCompleted:boolean = false;
console.log(payementCompleted)

let coursePurchased:boolean = true;
console.log(coursePurchased)

// array...used to store muliple values of the same type 

let students: string[] = [
    "ram",
    "venkat",
    "siva"
];
console.log(students)

let marks1: number[] = [
    90, 
    80, 
    99
];
console.log(marks1);

// Tuple... stores fixed number of values with fixed types 
let employee:[number, string] = [101, "venkat"];
console.log(employee)

let order: [number, string] = [1001, "Deliverd"];
console.log(order)