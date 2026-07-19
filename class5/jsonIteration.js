// json iteration means looping through JSON data to access, rad and manipulate the values 


let student = {
    name: "venkat",
    age: 20, 
    course: "Javascript"
}

// loop through object
for(let key in student) {
    // print key and value
    console.log(key, ":", student[key])
}

// array of objects
let users = [
    {name: "venkat", age: 20},
    {name: "sree", age: 26},
    {name: "rama", age: 40}
];

// loop through array
for(let user of users){
    console.log(user.name)
}

// object.keys().. return all the object keys

let ipl = {
    team: "RCB",
    color: "red",
    win: "yes"
};

//get all the keys
let keys = Object.keys(ipl);
console.log(keys);

// get the values
let values = Object.values(ipl);
console.log(values);

// both keys and values 
let entries = Object.entries(ipl);
console.log(entries)

// loop keys
keys.forEach(function(key){
    console.log(key, ":", ipl[key])
})

// loop values
values.forEach(function(value){
    console.log(value)
});

// loop entires 
for(let [key, value] of entries){
    console.log(key, ":", value)
}