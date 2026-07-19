

import { useParams } from "react-router-dom"

function UserDetails() {

    // useparams reads the value from the URL

    const { id } = useParams();

    const employees = [
        {

            id: "101",
            name: "venkat",
            city: "bangalore",
            state: "KA",
            pincode: 560036,
             department: "HR",
            experience: "25 years",
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum ducimus illum magnam nemo nam numquam ratione odit rerum voluptates est dignissimos itaque sit, exercitationem quibusdam. Beatae, fugiat corporis. Ex, itaque."
        },

        {
                id: "102",
            name: "Naresh",
            department: "HR",
            experience: "25 years",
            city: "bangalore",
            state: "KA",
            pincode: 560036,
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum ducimus illum magnam nemo nam numquam ratione odit rerum voluptates est dignissimos itaque sit, exercitationem quibusdam. Beatae, fugiat corporis. Ex, itaque."
        },

        {

            id: "103",
            name: "RAM",
            department: "Finance",
            experience: "15 years",
            city: "bangalore",
            state: "KA",
            pincode: 560036,
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum ducimus illum magnam nemo nam numquam ratione odit rerum voluptates est dignissimos itaque sit, exercitationem quibusdam. Beatae, fugiat corporis. Ex, itaque."
        },

        {
            id: "104",
            name: "SREE",
            department: "TESTING",
            experience: "10 years",
            city: "bangalore",
            state: "KA",
            pincode: 560036,
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum ducimus illum magnam nemo nam numquam ratione odit rerum voluptates est dignissimos itaque sit, exercitationem quibusdam. Beatae, fugiat corporis. Ex, itaque."
        }
    ];

    const employee = employees.find(emp => emp.id === id)

    return (
        <>
            User Details Page

            <hr/>

            <h3>Employee ID: {employee.id}</h3>
            <h3>Name: {employee.name}</h3>
            <h2>Department: {employee.department}</h2>
            <h1>State is: {employee.state}</h1>
            <h2>Details: {employee.description}</h2>
        </>
    )

}

export default UserDetails