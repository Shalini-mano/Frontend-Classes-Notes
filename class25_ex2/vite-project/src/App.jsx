
import { Routes, Route } from "react-router-dom"


// layout imports
import Layout from "./components/Layout"
import NotFound from "./components/Notfound"



// pages imports
import Home from "./pages/Home"
import About from "./pages/About"
import Users from "./pages/Users"
import UserDetails from "./pages/UserDetails"



// dashboard imports
import Dashboard from "./pages/Dashboard/Dashboard"
import Profile from "./pages/Dashboard/Profile"
import Settings from "./pages/Dashboard/Settings"
import Reports from "./pages/Dashboard/Reports"




function App() {

  return (
    <Routes>

      {/* parent Layout */}
      <Route path="/" element = {<Layout />}>
        <Route index element = {<Home />} />
        <Route path="about" element = {<About />} />
        <Route path="users" element = {<Users />} />

        {/* dynamic route */}
        <Route path="/users/:id" element = {<UserDetails />} />

        {/* nested routes */}
        <Route 
          path="dashboard"
          element = {<Dashboard />}
        >

          <Route path="profile" element = {<Profile />} />
          <Route path="settings" element = {<Settings />} />
          <Route path="reports" element = {<Reports />} />
        </Route>

        {/* invalid url */}
        <Route path="*" element = {<NotFound />} />
      
      </Route>
    </Routes>
  )

}

export default App