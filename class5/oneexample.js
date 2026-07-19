

let jsonData = `
{
    "companyName": "Guvi",
    "location": "chennai", 
    "departments": [
        {
            "departmentName": "Frontend", 
            "manager": "venkat", 
            "employees": [
                {
                    "id": 1, 
                    "name": "ravi", 
                    "skills": ["html", "CSS", "javascript"],
                    "salary": 40000
                },

                {
                    "id": 2, 
                    "name": "shaym", 
                    "skills": ["react", "TS", "Bootstrap"],
                    "salary": 50000
                }
            
            ]
        },


        {
            "departmentName": "Backend", 
            "manager": "ram", 
            "employees": [
                {
                    "id": 3, 
                    "name": "rahul", 
                    "skills": ["Node js", "Mongodb"],
                    "salary": 90000
                }
            
            ]
        }
    ]
}`;



// convert string into javascript object

let company = JSON.parse(jsonData);
// console.log(company);

// iterate main ojbec... for.. in

// loop thorugh the main company object

for (let key in company) {
    
    // print the key
    // console.log("KEY:", key);
    // console.log("Value", company[key])

}


// objec entries iteration 

for(let [key, value] of Object.entries(company)){
    // console.log(key, ":", value)
}

// console.log(company.companyName)

// itearte department array using for.. of

for(let department of company.departments) {
    console.log("Department Name:", department.departmentName);
    console.log("Manager:", department.manager)
}



// itearte the skills array 

// for(let department of company.departments){

//     // loop employeess
//     for(let employee of department.employees) {
//         console.log("Employee::", employee.name)
//         // skills in an array
//         for(let skill of employee.skills) {
//             console.log("Skill:=>", skill)
//         }
//     }
// }

company.departments.forEach(function(department){

    // loop the departments
    let highSalaryEmployees = department.employees.filter(function(employee){
        return employee.salary > 60000
    })
    console.log(highSalaryEmployees)
})