// function is the block of code that perfroms specifc task 
//function helps us to write the reusable code

// function functionName(paramter: type) : returnType {
//     return value
// }


// function with parameter
function greet(name: string) : string {
    return "Hello " + name
}

console.log(greet("Venkat"))


// function without parameters.. a function does not accept any input
// void... function does not return anthing


function sayHello():void {
    console.log("hello world")
}
sayHello();


// number
function add(a:number, b:number) : number{
    return a + b
}
console.log(add(10, 20))


function getFullName(firname: string, lastName: string) {
    return firname + " " + lastName
}
console.log(getFullName("venkat", "gopichand"));




// boolean value
function isAdult(age: number) : boolean {
    return age >= 18;
}

console.log(isAdult(20)); //true
console.log(isAdult(10)); //false



// optional parameter ?
function welcome(name: string, city?: string) : string {
    if(city){
        return `Welcome ${name} from ${city}`
    }

    return `welcome ${name}`

}

console.log(welcome("venkat"));
console.log(welcome("Venkat", "banglore"))


// default parameters.. provide the default value if the user does not pass 

function greetUser(name: string = "guest") : string {
    return  `Hello ${name}`;
}
console.log(greetUser("venkat"));
console.log(greetUser())