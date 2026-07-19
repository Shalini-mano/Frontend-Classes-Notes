
// javascript object 

let users = {
    name: "ram",
    age: 25, 
    greet: function() {
        console.log("hello ")
    }
}

console.log(users);
// convert js object to JSON
let jsonData = JSON.stringify(users);
console.log(jsonData)

// JSON.stringify()..> converts our javacript object to -> JSON string 


// why we use stringify()
// ->sending the data to server
// -> store in localStorage 
// -> api requests


// JSON.parse()... converts JSON string => javascript object

let jsonData1 = '{"name": "rama", "age": 20}';
console.log(jsonData1);

let user = JSON.parse(jsonData1);
console.log(user);
console.log(user.name)

