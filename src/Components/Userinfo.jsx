import React from "react";
import LoginUserInfo from "./LoginUserinfo";
import SignupuserInfo from "./Signupuserinfo";
import Userinfoquery from "./Userinfoquery";
import "./Userinfo.css"
const Userinfo = () => {
  
    return(
        <>
   <div className="ucontainer">
        <div>
             <LoginUserInfo/>
        </div>
      <div>
          <SignupuserInfo/>
      </div>
        <div>
            <Userinfoquery/>
        </div>
   </div>
        </>
    )
   
        }
export default Userinfo