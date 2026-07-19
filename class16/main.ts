// object types are used to define the structure of an object

// 1) what properties an object should have
// 2) the data type of each property 
// 3) whenther the propertied are required or optional


let student: {
    studentID: number;
    studentName: string;
    studentCourse: string
} = {
    studentID: 101,
    studentName: "ram",
    studentCourse: "MERN STACK"
}

console.log(student)


let employee : {
    empID: number;
    empName: string;

    address: {
        city: string;
        state: string;
        pincode: number
    };
} = {
    empID : 101,
    empName: "RAM",
    address: {
        city: "bangalore",
        state: "karnataka",
        pincode: 560001
    }
}
console.log(employee);
console.log(employee.address.city)


let student1 : {
    id: number;
    name: string;
    skills: string[]
} = {
    id: 1, 
    name: "venkat",
    skills: ["HTML", "CSS", "javascript"]
}

console.log(student1.skills)



let order: {
    orderId: number;

    items: {
        productName: string;
        quantity: number
    }[]
} = {
    orderId: 5001,

    items: [
        {
            productName: "Laptop",
            quantity: 1
        },
        {
            productName: "Mouse",
            quantity : 2
        }
    ]
}

console.log(order);
console.log(order.items[1]?.productName)