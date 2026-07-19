// includes... method check whether an array contains the specific element 

// it returns true if the element is exits, false if the element does not exist 

let students = ["ram", "sita", 'venkat'];

// check if venkat is exists 
let result = students.includes("venkat");
console.log(result)

// proudct lists

let products = ["mobile", "laptop", "watch"];

let result = products.includes("shoes");
console.log(result)


let roles = ["admin", "editor", "user"];

let result = roles.includes('admin');
console.log(result);


// // concat..method combines two or more array into a new array

let classA = ["ram", "sita"];
let classb = ["venkat", "ravi"];

let allStudents = classA.concat(classb);
console.log(allStudents);


// find method... retursn the first element that satisfies the condition 

let numbers = [10, 11, 15, 20, 25, 6];

let result = numbers.find((num) => {
    return num % 2 === 0
})

console.log(result);

// findindex... method retuns the index position of the first matching element


let numbers = [9, 11, 15, 20, 25, 6];

let result = numbers.findIndex((num) => {
    return num % 2 === 0
})

console.log(result);


// findlast() returns the last element that satisfied the condition 
// let numbers = [9, 11, 15, 20, 25, 6];

let result = numbers.findLast((num) => {
    return num % 2 === 0
})

console.log(result);

// findLastIndex ethod retuns the index position of the last matching element

let numbers = [9, 11, 15, 20, 25, 6];

let result = numbers.findLastIndex((num) => {
    return num % 2 === 0
})

console.log(result);