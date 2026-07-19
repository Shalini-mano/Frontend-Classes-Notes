// types is also helps to create blueprint for an object and it create the cuto name for any types
// it can represe.. object, primtive types, union types, intersection, tuples, functions...

//ex 1
interface Employee {
    id: number, 
    name: string
}

const emp: Employee = {
    id: 101,
    name: "ram"
};
console.log(emp)

// ==========================

type Employee1 = {
    id: number; 
    name: string
}

const emp1: Employee1 = {
    id: 101,
    name: "ram"
}
console.log(emp1)

// ex2
type Add = (a: number, b: number) => number;
const sum : Add = (a, b) => a + b;
console.log(sum(10, 20))

interface Add1 {
    (a: number, b: number) : number
}
const sum1: Add1 = (a, b) => a + b;
console.log(sum1(10, 20))


//ex3
type Names = string[];
const users: Names = [
    "ram",
    "venkat",
    "siva"
]
console.log(users)

interface Names1 {
    [index: number]: string
}

const users1: Names1 = [
    "ram",
    "venkat",
    "siva" 
];
console.log(users1);

// primitive types
type UserId = number;
let id: UserId = 1001;
console.log(id);

// interface UserId1 = number; we cant assign the primtive types

// union type
type Status = 
| "Success"
| "Error"
| "Loading";

let result1: Status = "Success";
let result2: Status = "Error";
console.log(result1);
console.log(result2)

// interface Status1 +  //not possible 
// "success" |

// declaration merging
interface Student {
    id: number;
}

interface Student {
    name: string
}

const st11: Student = {
    id: 101, 
    name: "venkat"
}
console.log(st11)


// merging declartion is not possible w r t types