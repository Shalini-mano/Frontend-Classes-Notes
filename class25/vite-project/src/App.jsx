import { Route, Link, Routes, BrowserRouter as Router } from "react-router-dom"

import Home from "./components/Home/Home"
import About from "./components/About/About"
import Contact from "./components/Contact/Contact"
import Services from "./components/Services/Services"
import Products from "./components/Products/Products"
import Profile from "./components/Profile/Profile"
import Dashboard from "./components/Dashboard/Dashboard"
import Settings from "./components/Settings/Settings"
import Login from "./components/Login/Login"
import NotFound from "./components/NotFound/NotFound"
import "./App.css"
import Layout from "./components/Layout/Layout"

function App() {

  return (
    <Router>
      <div className="container">
        <Routes>
          {/* Layout is main route */}
          <Route path="/" element={<Layout />}>
          {/* nested routes inside the main "Layout" */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />

          </Route>

        </Routes>
      </div>
    </Router>
  )

}

export default App