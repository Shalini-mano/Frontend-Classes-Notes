
import { createContext, useState } from "react";

// create the context 
export const EmployeeContext = createContext();

// provider component 

function EmployeeProvider({children}) {

    const [employee] = useState({
        id: 101,
        name: "RAM",
        department: "Engineering",
        location: "Bangalore",
        email: "ram@gmail.com"
    });


    return (
        // provide the employee to every child
        <EmployeeContext.Provider value={{employee}}>
            {children}
        </EmployeeContext.Provider>
    )

}

export default EmployeeProvider



