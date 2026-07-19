



let students = ["ram", "venkat", "ravi"];
console.log(students)

let marks = [90, 80, 70, 35];
console.log(marks);

// mixed array.. arrays can store different data types 
let data = ["ram", 26, true];
console.log(data)



// index in arrays: eace value in an array has a position called an index...array index will starts from 0

let colors = ["red", "orange", "purple"];
// access the array values using the index
console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2])

// change the array values 
let colors1 = ["red", "orange", "purple"];
colors1[0] = "green";
console.log(colors1)


// array length.. gives the total number of elements 
let colors2 = ["red", "orange", "purple"];
console.log(colors2.length)


// we can also create the empty arrays
let users = []; //empty array
users[0] = "admin";
users[1] = "manager";
console.log(users);


// array using construtor ...no need use just for the knowledge purpose 

let nums = new Array(1, 2, 3, 4, 5);
console.log(nums)


let num2 = [1, 2, 3, 4, 5]; //use thjs
console.log(num2)

let onlineUsers = ["ravi", "venkat", "sree"];

console.log(onlineUsers[0])

// add another user
onlineUsers[3] = "jack";
console.log(onlineUsers);


// array stores muliple values, uses the index to store the value... starts 0
//access array[index] and array.length


// pass by value 
// pass by refernce -> non primtive //reference memory