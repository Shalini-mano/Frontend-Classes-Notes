// join method....converts all the array elements into a single string

let students = ["ram", "venkat","ravi"];
console.log(students);
// join names with comma
let result = students.join(", ")
console.log(result);


let address = ["bangalore", "karantata", "india"];
let fulladdress = address.join("-");
console.log(fulladdress)


// convert array into sentence
let words = ["javascript", "is", "awesome"];
console.log(words)
let sentence = words.join(" ");
console.log(sentence)

let folders = ["users", "pictures", "class4"];
let path = folders.join("/");
console.log(path)



// // splice.. method adds, removes or replaces elements in an array
// // array.splice(startindex, deleteCount, item1, item2.....)
let numbers = [10, 20, 30, 40];  //10, 40

numbers.splice(1, 2);
console.log(numbers)


// add the new elements
let students = ["rama", "venkat", "rahul"];

//add the student at index 1
students.splice(1, 2, "sita", "jack", "ravi");
console.log(students)


// slice method returns a portion of an array without changing the original array

// slice... array.slice(start, end).. start will in included, end will be excluded

let students = ["rama", "sita", "venkat", "ravi"];
let result = students.slice(0, 2);
console.log(result)


let chats = ["hi", "hello", "good morning", "welcome"];

let recentchats = chats.slice(2);
console.log(recentchats)