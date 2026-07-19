interface User {
    id: number;
    name: string
}

interface User {
    email: string
}

const user: User = {
    id: 101,
    name:"venkat",
    email: "venkat@gmail.com"
}

console.log(user)


// product + discount...type intersection

type Product = {
    id: number;
    name: string
}

type Discount = {
    discount: number;
}

type ProductWithDiscount = Product & Discount;

const mobile: ProductWithDiscount = {
    id: 1, 
    name: "iphone",
    discount: 10
}

console.log(mobile)


type PaymentStatus = "Pending" | "Success" | "Faild";
let payment :PaymentStatus = "Success";
console.log(payment)


// login user role
type Role = "Admin" | "Manager" | "Employee";
let userRole : Role = "Admin";
console.log(userRole)


// interface + type

type OrderStatus = "Placed" | "Preparing" | "OutForDelivery" | "Delivered";

interface Customer {
    customerId: number;
    customerName: string
}

interface Order {
    orderId: number;
    totalAmount: number;
    customer: Customer;
    status: OrderStatus
}

const order: Order = {
    orderId: 5001, 
    totalAmount: 799,
    customer: {
        customerId: 101, 
        customerName: "ram"
    },
    status: "OutForDelivery"
};
console.log(order)


type ProjectStatus = "NotStarted" | "Inprogress" | "InPROD";

interface TeamMember {
    memberId: number;
    memberName: string
}

interface Project {
    projectID: number;
    projectName: string;
    status: ProjectStatus;
    teamMembers: TeamMember[]
}

interface Employee {
    empid: number;
    empName: string;
    projects: Project[]
}

const employee1: Employee = {

    empid: 101, 
    empName: "Ram",
    projects: [
        {
            projectID: 1, 
            projectName: "guvi learning platform",
            status: "Inprogress",
            teamMembers: [
                {
                    memberId: 1,
                    memberName: "raj"
                },

                {
                    memberId: 2, 
                    memberName: "ravi"
                }
            ]
        }
    ]
}
console.log(employee1)