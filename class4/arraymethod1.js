// javascript array methods 
// push method => used to add one or more elements to the end of the array
//ex1:  adding new student 

let students = ["ram", "venkat"];
// add the new students at the end 
students.push("sree");
console.log(students)

let cart = ["shoes", "t-shirt"];
cart.push("watch", "AC");
console.log(cart);

// let messages = ["hello", "how are you"]; //exisiting messages
// messages.push("i am fine");
// console.log(messages);

// pop: method removes the last element from an array 

// remove the last product 
let products = ["mobile", "laptop", "watch"];
products.pop();
console.log(products)


// stack example
let stack = [10, 20, 30];
stack.pop();
stack.pop();
stack.pop();
stack.pop();
console.log(stack)

// shift method... method removes the first element from an array

let customers = ["ram", "ravi", "venkat"];
customers.shift();
console.log(customers)


let notifications = ["message1", "message2"];
notifications.shift(); //remove the oldest notifications 
console.log(notifications)

// unshift..methods adds one or more elements to the beginning of an array


let queue = ["sita", "venkat"];

queue.unshift("rama");

console.log(queue)

// task priority
let tasks = ["complete homework", "watch movies "];

tasks.unshift("attend the meeting");
console.log(tasks)

// push... adding the element at the end
// pop... removing the elemnt from the end 
//shift.... remove the element from the beginning
//unshift... add the element from the beginning