import React from "react";
import girl from "../assets/girl2.webp"
import "./Mainsignup.css"
import { useNavigate }  from "react-router-dom";
import { useState, useEffect } from "react";           

const Mainsignup=()=>{
     const Navigate=useNavigate();
     const [input1,setInput1]=useState("");
     const [input2,setInput2]=useState("");
     const [input3,setInput3]=useState("");
     const [input4,setInput4]=useState(""); 
     const [input5,setInput5]=useState("");  
     const[input6,setInput6]=useState("");
     const [p,setP]=useState(false)
     const [p1,setP1]=useState(false)
     const [p2,setP2]=useState(false)
     const [p3,setP3]=useState(false)   
     const [p4,setP4]=useState(false) 
     const[p5,setP5]=useState(false)  
     const spchar=["!","@","#","$","%","^","&","*","(",")","-","_","=","+","/","<",">","?"]
     const phn=["0","1","2","3","4","5","6","7","8","9" ]

     const [allUsers,setAllUsers]=useState([]);

     useEffect(()=>{
         const storedUsers=JSON.parse(localStorage.getItem("signupUsers"))||[];
         setAllUsers(storedUsers);
     },[]);

    return(
        <>
        <div className="mainsignup">
            <div className="image">
                <img src={girl} alt=""  className="girl"/>
            </div>
            <div className="formsignup">
                <div className="one">
                    <div className="firstname">
                        <label htmlFor="">First Name</label>
                        <input type="text" placeholder="enter your first name" value={input3} onChange={(e)=>{
                            setInput3(e.target.value)
                        }}/>
                    </div>
                    <div className="lastname">
                        <label htmlFor="">Last name</label>
                        <input type="text" placeholder="enter your last name"value={input4} onChange={(e)=>{
                            setInput4(e.target.value)
                        }} />
                    </div>
                </div>
                <div className="two">
                    <label htmlFor="">Contact number</label>
                    <input type="tel"   placeholder="XXXXXXXXXXX" 
                    value={input5}  onChange={(e) => {
                        setInput5(e.target.value);
                    }}/>
                </div>
                <div className="three">
                    <label htmlFor="">Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={input6}
                        onChange={(e) => {
                            setInput6(e.target.value);
                        }}
                    />
                </div>
                <div className="four">
                    <div className="user">
                        <label htmlFor="">Username</label>
                        <input type="text" placeholder="Enter username" value={input1} onChange={(e)=>{
                            setInput1(e.target.value)
                        }}/>
                    </div>
                    <div className="user">
                        <label htmlFor="">Password</label>
                        <input type="password" placeholder="enter password" value={input2} onChange={(e)=>{
                            setInput2(e.target.value)
                        }}/>
                    </div>
                </div>
                <button onClick={() => {
                    const checkChar = spchar.some((e) => input2.includes(e));
                    const digitsOnly = input5.split("").every((char) => phn.includes(char));
                    const hasAt = input6.includes("@gmail.com");

                    const badpass= input2.trim().length <= 4;
                    const badUserPass = input1.trim().length <= 4 ;
                    const badNames = input3.trim().length === 0 || input4.trim().length === 0;
                    const badPasswordChar = !checkChar;
                    const badEmail = input6.trim().length === 0 || !hasAt;
                    const badPhone = !digitsOnly || input5.trim().length !== 11;

                    setP1(badpass)
                    setP(badUserPass);
                    setP4(badNames);
                    setP2(badPasswordChar);
                    setP5(badEmail);
                    setP3(badPhone);

                    if (!badUserPass && !badNames && !badPasswordChar && !badEmail && !badPhone && !badpass) {
                        const newUser={
                            firstName: input3,
                            lastName: input4,
                            phone: input5,
                            email: input6,
                            username: input1,
                            password: input2
                        };
                        const updatedUsers=[...allUsers,newUser];
                        setAllUsers(updatedUsers);
                        localStorage.setItem("signupUsers",JSON.stringify(updatedUsers));

                        Navigate("/user");
                    }
                }}>
                    Sign up
                </button>

                {
                    p && <p style={{color:"red"}}>Username can't be empty should be atleast 5 character</p>
                }
                {
                    p1 &&  p && <p style={{color:"red"}}>Password can't be empty should be atleast 5 character</p>
                }
                {
                    p2 && <p style={{color:"red"}}>Password should contain speacil characters</p>
                }
                {
                    p3 && <p style={{color:"red"}}>Phone number should contain 11 digits only </p>  
                }
                {
                    p4 && <p style={{color:"red"}}>First name and Last name cannot be empty </p>
                }
                {
                    p5 && <p style={{color:"red"}}>Email can't be empty , should include domain</p>
                }
            </div>
        </div>
        </>
    )
}

export default Mainsignup
