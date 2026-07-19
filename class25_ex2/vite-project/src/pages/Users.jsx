import { Link } from "react-router-dom"


function Users() {

    const employees = [
        {
            id: 101,
            name: "venkat",
            department: "IT",
            experience: "5 years"
        },

        {
            id: 102,
            name: "Naresh",
            department: "HR",
            experience: "25 years"
        },

        {
            id: 103,
            name: "RAM",
            department: "Finance",
            experience: "15 years"
        },

        {
            id: 104,
            name: "SREE",
            department: "TESTING",
            experience: "10 years"
        }
    ]

    return (
        <>
           <div>
            <h1>Employees</h1>
            <table border= "1" cellPadding= "10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Experience</th>
                        <th>Profile</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        employees.map(employee => (
                            <tr>
                                <td>{employee.id}</td>
                                <td>{employee.name}</td>
                                <td>{employee.department}</td>
                                <td>{employee.experience}</td>
                                <td>
                                    <Link to = {`/users/${employee.id}`}>
                                        Profile
                                    </Link>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
           </div>
        </>
    )

}

export default Users