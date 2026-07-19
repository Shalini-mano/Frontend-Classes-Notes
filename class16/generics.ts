
// genereics allow us to create the reusable components (functions, classes, interfaces, types) 
// that can work with different data types by mantaiingthe type safety 


function getValue(value: any) :any {
    return value;
}

// pass the number
let num = getValue(100);

// pass the string
let name = getValue("venkat");

// pass the boolean
let status = getValue(true)

num.toUpperCase(); 

console.log(num);
console.log(name);
console.log(status)



// generics.... 

// function functionName<T>(parameter: T) : T {
//     return parameter
// }

// T Means... TYPE parameter
// inside T, can be any datatype(number, string, boolean)
// T output

// typescript automatically checks the type


function someValue<T>(value: T) : T {
 return value;
}

// number

let num1 = someValue<number>(100);

let name1 = someValue<string>("Venkat");

let status1 = someValue<boolean>(true);

console.log(name1);
console.log(num1);
console.log(status1)

num.toUpperCase()