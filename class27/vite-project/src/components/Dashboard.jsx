
 
import EmployeeSection from "./EmployeeSection"

function Dashboard() {

    return (
         <div style={{border: "2px solid blue", padding: "15px", marginTop: "20px"}}>
           <h2>Dahsboard</h2>
           {/* dashboard doesn't use employee */}
           <EmployeeSection  />
        </div>


    )

}

export default Dashboard