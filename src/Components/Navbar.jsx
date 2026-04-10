import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Navbar.css"
const Navbar=()=>{

   const navigate = useNavigate();

    return(<>
     <header>
        <div className="logo">She<span>Track.</span></div>
      <nav>
       <ul>
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/blogs")}>Blogs</li>
  
        <li onClick={() => navigate("/login")}>Login</li>
        <li onClick={() => navigate("/signup")}>Signup</li>
              <li onClick={() => navigate("/period")}>Period Tracker</li>
      </ul>
      </nav>
    </header>
    </>)
}
export default Navbar