
let product :  {
    id: number;
    name: string;
    price: number
} = {
    id: 191,
    name: "iphone",
    price: 90000
};

// product.price = "ninety thousand";

console.log(product)


let employee : {
    empId: number;
    empName: string;
    department: string;
    address: {
        city: string, 
        state: string, 
        zip: number
    },
    skills: string[];
    projects: {
        projectId: number;
        projectName: string;
        description: string;
        teamMembers: {
            memberName: string, 
            memberSkill: string
        }[];
    }[];
  
} = {
    empId: 1001,
    empName: "ram",
    department: "Engineering",
    address: {
        city: "bangalore",
        state: "KA",
        zip: 560036
    },
    skills: [
        "javascript",
        "react",
        "typescript",
        "nodejs"
    ],

    projects: [
        {
            projectId: 1,
            projectName: "guvi online shopping",
            description: "online shopping is the project......",
            teamMembers: [
                {
                    memberName: "ram",
                    memberSkill: "javascript"
                }
            ]
        },

        {
            projectId: 2,
            projectName: "Flight booking",
            description: "online flight booking is the project......",
              teamMembers: [
                {
                    memberName: "venkat",
                    memberSkill: "typescript"
                }
            ]
        },

    ]
    

};

console.log(employee.projects[0]?.teamMembers)