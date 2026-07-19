// ES6...ECMASCRIPT

let name = "venkat";
let age = 20;
let address = "bangalore";
let country = "india"

let message = "My name is " + name + " and i am " + age + " years old" + "From " + address + " " + "country is " + country; //normal way of doing
let message1 = `My name is ${name} and i am ${age} years old, from ${address} and country is ${country}`
console.log(message);
console.log(message1);


let item = "Mobile";
let quantity = 2;
let price = 15000;

let total = quantity * price;

console.log(
    "You purchased " +
    quantity +
    " " +
    item + 
    " for Rs. " +
    total
)

console.log(`You purchased ${quantity} ${item} for Rs. ${total}`)


let num1 = 10;
let num2 = 20;
console.log(`Sum = ${num1 + num2}`)



function greet(name){
    return `Hello ${name}`
}
console.log(`${greet("venkat")}, Welcome to INDIA`);



let username = "venkat";
let city = "bangalore";
let role = "Mentor";

let profile = `

Name: ${username}
city: ${city}
Role: ${role}
`;

console.log(profile)


let studentName = "Ram";
let marks = 85;

console.log(`
    Student: ${studentName}
    Marks: ${marks}
    Result: ${marks >=35 ? "PASS" : "FAIL"}
    `);
