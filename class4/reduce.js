// reduce method.. is used to reduce all the array elements into a single value
//sum, average, boject, array , count, max value, min value, group data 


// array.reduce(function(accumulator, currentValue){

// }, initialvalue);

// accumulator: stores the previous result, if we are providing intitial value, then acc will take first value as the initiial value 
// currentValue: current array element
// initialvalue: starting value

//  i wanted to find the sum of numbers
let numbers = [10, 20, 30, 40, 50];

let result = numbers.reduce((acc, curr) => {
    return acc + curr
}, 0);

console.log(result)

// 1) 5 + 10 = 15
// 2) 13 + 20 = 35
// 3) 35 + 30 = 65
// 4) 65 + 40 = 105;
// 5) 105 + 50 = 155


// map method.. used to create a new array by tranforming every 
// element in an existing array

let nums = [1, 2, 3, 4];

// double the numbers 
let doubled = nums.map((num) => {
    return num * 2
})

console.log(nums);
console.log(doubled)
