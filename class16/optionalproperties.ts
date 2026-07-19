// optional property that may or may not exist in an object (ts ?..question mark)


type Student = {
    name: string;
    age?: number
}

let studetn1: Student = {
    name: "venkat",
    age: 20
}

let student2: Student = {
    name: "ravi",
}


console.log(studetn1)
console.log(student2)


type Cutomer = {
    name: string, 
    city?: string
}

function printCustomer(customer: Cutomer){
    console.log("Name:", customer.name);
    console.log("City", customer.city)
}

printCustomer({
    name:"venkat"
})

printCustomer({
    name: "ram",
    city: "bangalore"
})