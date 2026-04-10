import React  from "react";
import "./HomeContent.css"
import { useNavigate } from "react-router-dom";
const HomeContent=()=>{
    const Navigate=useNavigate();
    return(
        <>
        <div className="main">

            <div className="welcome">
                <h1>Welcome to She Track!</h1>
          <p>"SheTrack makes it easy to manage your health and wellness. From period tracking to self-care tips, stay organized and informed while taking care of yourself every day."</p>
            </div>
            <div className="btn">
                <button onClick={()=>{
                Navigate("/period")
                }}>Track your periods Now!</button>
            </div>
        </div>
                </>
    )
}
export default HomeContent