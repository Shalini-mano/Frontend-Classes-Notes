import { NavLink, Outlet } from "react-router-dom"


function Dashboard() {


    return (
        <div>
            <h1>Employee Dashboard</h1>

            <nav>
                <NavLink
                    to="profile"
                >Profile</NavLink>

                <NavLink
                    to="reports"
                >Settings</NavLink>

                <NavLink
                    to="settings"
                >Reports</NavLink>
            </nav>

            <hr />

            {/* child routes of the dashboard */}
            <Outlet />


        </div>
    )

}

export default Dashboard