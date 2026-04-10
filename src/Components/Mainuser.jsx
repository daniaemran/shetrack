import React from "react";
import ad from"../assets/ad.webp"
import "./Mainuser.css"
const Mainuser=()=>{
   
    return(
       
        <>
    <div className="wcontainer">
            <div className="img">
            <img src={ad} alt="" />
        </div>
       <div className="welcome-funny">
<h1>Glad You’re Here!</h1>
<p>No matter where you navigate from, this spot is your happy corner </p>

    </div>
    </div>
        </>
    )
}
export default Mainuser