// // for....in loop
// // for....of loop
// // foreach


// // for..in loop used to loop through object keys(properties) or array indexes

// // for(let key in object){

// // }

// let student = {
//     name: "Ram",
//     age: 20,
//     city: "bangalore"
// }
// console.log(student.name);
// console.log(student.age);
// console.log(student.city)

// for(let key in student){
//     console.log(key + " : " + student[key])
// }

// // for....of loop
// // used to loop through values of an array, strings etc

// // for (let value of array)

// let mobiles = ["oppo", "vivo", "iphone"];

// for (let mobile of mobiles){
//     console.log(mobile)
// }




// let user = {
//     name: "venkat",
//     age: 20
// }

// for(let u of Object.keys(user)){
//     console.log(u)
// }

// // iterable is object that can be looped over one value at a time

// // for .. of,

// // //if something is iterable, JS can say
// // give the first value, 
// // give the next value
// // give the next value 
// // stop when finished


// let arr = [190, 10, 20];
// for(let value of arr){
//     console.log(value)
// }

// let name = "shudarsha";
// for(let ch of name){
//     console.log(ch)
// }

// let set = new Set([1, 2, 3]);
// for(let num of set){
//     console.log(num)
// }

// let map = new Map([
//     ["name", "sudharsana"],
//     ["age", 20]
// ])

// for(let n of map){
//     console.log(n)
// }



// object is key value data, not simple ordered list

// 


// foreach used to loop array only, and executes a function for each element

// array.forEach(function(value, index))

// let nums = [10, 20, 30];

// nums.forEach(function(value, index){
//     console.log(index + " " + value)
// })


// let nums = [10, 20, 30];

// let sum = 0;

// nums.forEach(function(num) {
//     sum = sum + num
// })
// console.log(sum)


// let students = ["ram", "joy", "venkat"];
// students.forEach(function(name) {
//     console.log(name + "is present")
// })

// // filter, sort, reverse, fill, index, first

let user = {
    name: "ram",
    age: 20
}

Object.keys(user).forEach(function(u) {
    console.log(u)
})


let set = new Set([1, 2, 3]);
set.forEach(function(num){
    console.log(num)
})

let map = new Map([
    ["name", "ram"],
    ["age", 50]
])
map.forEach(function(value,key){
    console.log(key + ": " + value)
})



