// function expression... store a function inside a variable 

const muliply  = function(a: number, b : number): number {
    return a  * b
}

console.log(muliply(5, 4))


// arrow functions... shorted syntax for the functions

const divide = (a: number, b: number):number => {
    return a / b
}
console.log(divide(20, 4))

// arrow function for th square
const square = (num: number) : number => num * num;
console.log(square(6))


// function type.. we can define the type of the function 

let calculate: (x:number, y:number) => number;

calculate = function(x, y) {
    return x + y;
}

console.log(calculate(10, 5))


// function with object parameter

function displayUser(user: {name: string, city: string}) :void{
    console.log(`Name: ${user.name}`);
    console.log(`City is: ${user.city}`)

}

displayUser({
    name: "venkat",
    city: "bangalore"
});


// function with array parameter
function printNumbers(numbers: number[]) :void {
    for(let num of numbers) {
        console.log(num)
    }
}

printNumbers([10, 2, 4, 10, 60]);


// callback function 

function processData(callback: () => void) : void{
    console.log("Processing data");
    callback();
}

processData(function() {
    console.log("Data processed successfully")
})