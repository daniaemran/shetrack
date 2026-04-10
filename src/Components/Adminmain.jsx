import React from "react";
import "./Adminmain.css"
import a from "../assets/adminintro.webp"
const Adminmain=()=>{
    return(
        <>
     <div className="wcontainer">
           <div className="img1">
            <img src={a} alt="" />
        </div>
     <div className="adminwelcome">
            <h1> All Hail, Supreme Admin!</h1>
            <p>Keep calm and manage chaos like a pro. </p>
         
        </div>
     </div>
        </>
    )
}
export default Adminmain