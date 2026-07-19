// filter method... creates the new array containing the
//  only elements that satisfy the condition 

// //ex1
let numbers = [10, 15, 20, 25, 30];

// filter only even numbers 
let evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;
})

console.log(evenNumbers)


//ex2
let users = [
    "active",
    "inactive",
    "active",
    "inactive"
];

let activeUsers = users.filter((user) => {
    return user === "active"
});

console.log(activeUsers);

//ex3
let prices = [500, 1500, 300, 2500];

let expensiveProducts = prices.filter((price) => {
    return price > 1500;
})
console.log(expensiveProducts)


// every method.. checks all the elements statisy the condition 

// it returns true => if all elements satsify the condition 
// if returns false => if at least on element fails

//ex 1
let marks = [40, 50, 60, 99];

let result = marks.every((mark) => {
    return mark >=35
});

console.log(result);

//ex;2
let stock =[10, 5, 0, 20];
// check all the products available 
let available = stock.every((item) => {
    return item > 0
})
console.log(available)

//ex:3
let ages = [18, 22, 30, 15];
let adults = ages.every((age) => {
    return age >=18
})

console.log(adults)

// some() method checks whether at least one element satisfies a condition

// it retursn true, if atleast one element satisifes the condition 
// false -> in none satisfy

// check any failed student

//ex: 1
let marks = [80, 25, 90, 70]; //student marks

let failed = marks.some((mark) => {
    return mark < 35
})
console.log(failed);


//ex: 2
let numbers = [10, 20, -5, 30];
let negative = numbers.some((num) => {
    return num < 0
})

console.log(negative)


//ex:3
let stock = [5, 10, 10, 8];

let outOfStock = stock.some((item) => {
    return item === 0
})
console.log(outOfStock)