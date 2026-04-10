import React from "react";
import girl from "../assets/girl2.webp";
import "./Mainlogin.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Mainlogin = () => {
 const Navigate = useNavigate();
 const [input1, setInput1] = useState("");
 const [input2, setInput2] = useState("");
 const [pUser, setPUser] = useState(false);
 const [pPass, setPPass] = useState(false);
 const [p2, setP2] = useState(false);
 const spchar = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+", "/", "<", ">", "?"];
 const [allUsers, setAllUsers] = useState([]);

 useEffect(() => {
   const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
   setAllUsers(storedUsers);
 }, []);

 return (
   <>
     <div className="form">
       <div className="image">
         <img src={girl} alt="" className="girl girl-illustration" />
       </div>
       <div className="loginForm">
         <h1>Login Form</h1>
         <label htmlFor="">Username</label>
         <input type="text" placeholder="Enter your name" value={input1} onChange={(e) => {
           setInput1(e.target.value)
         }} />
         <label htmlFor="">Password</label>
         <input type="password" placeholder="Enter password" value={input2} onChange={(e) => {
           setInput2(e.target.value)
         }} />

         <p>Already have an account? <a href="/signup" onClick={() => {
           Navigate("/signup")
         }}>Signup</a></p>
         <p></p>

         <button onClick={() => {
           const checkChar = spchar.some(e => input2.includes(e));

           if (input1 === "Admin" && input2 === "1234") {
             Navigate("/Admin");
             setPUser(false);
             setPPass(false);
             setP2(false);
             return;
           }

           const badUser = input1.length <= 4;
           const badPass = input2.length <= 4;
           const badChar = !checkChar;

           setPUser(badUser);
           setPPass(badPass);
           setP2(badChar);

           if (!badUser && !badPass && !badChar) {
             const newUser = { username: input1, password: input2 };
             const updatedUsers = [...allUsers, newUser];
             setAllUsers(updatedUsers);
             localStorage.setItem("users", JSON.stringify(updatedUsers));

             Navigate("/user");
             setPUser(false);
             setPPass(false);
             setP2(false);
           }
         }}>Login</button>

         {pUser && <p style={{ color: "red" }}>Username should be at least 5 character</p>}
         {pPass && <p style={{ color: "red" }}>Password should be at least 5 character</p>}
         {p2 && <p style={{ color: "red" }}>Password should contain special characters</p>}
       </div>
     </div>
   </>
 )
}

export default Mainlogin;
