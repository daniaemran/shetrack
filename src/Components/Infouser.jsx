import React, { useState, useEffect } from "react";
import User from "../assets/user.webp";
import "./Admininfo.css";
import PeriodGraph from "./Chartuser";
import BMIPieChart from "./BmiPIeChart";
import "./Infouser.css" 
const Infouser = () => {
    const [name, setName] = useState("Rameen");
    const [dob, setDOB] = useState("17 june 2004");
    const [number, setNumber] = useState("456787999");
    const [email, setEmail] = useState("rameen@gmail.com");

    const [isEdit, setIsEdit] = useState(false);
    const [tempName, setTempName] = useState("");
    const [tempDOB, setTempDOB] = useState("");
    const [tempNumber, setTempNumber] = useState("");
    const [tempEmail, setTempEmail] = useState("");

    useEffect(() => {
        const u = JSON.parse(localStorage.getItem("loggedInUser"));
        if (u) {
            setName(u.username || "");
            setEmail(u.email || "");
            setNumber(u.number || "");
            setDOB(u.dob || "");
        }
    }, []);

    return (
        <>
        <div className="userinfo">
         <div className="charts">
               <div className="pie">
                   <PeriodGraph/>

            </div>
            <div className="pie">
                <BMIPieChart/>
            </div>
         </div>
                <div className="adminprofile">
                <div className="image">
                    <img src={User} alt="" />
                </div>

                <table className="admintable">
                    <tbody>
                        <tr>
                            <td>Name:</td>
                            <td>
                                {isEdit ? (
                                    <input value={tempName} onChange={(e) => setTempName(e.target.value)} />
                                ) : (
                                    name
                                )}
                            </td>
                        </tr>

                        <tr>
                            <td>Email:</td>
                            <td>
                                {isEdit ? (
                                    <input value={tempEmail} onChange={(e) => setTempEmail(e.target.value)} />
                                ) : (
                                    email
                                )}
                            </td>
                        </tr>

                        <tr>
                            <td>Contact Number:</td>
                            <td>
                                {isEdit ? (
                                    <input value={tempNumber} onChange={(e) => setTempNumber(e.target.value)} />
                                ) : (
                                    number
                                )}
                            </td>
                        </tr>

                        <tr>
                            <td>DOB:</td>
                            <td>
                                {isEdit ? (
                                    <input value={tempDOB} onChange={(e) => setTempDOB(e.target.value)} />
                                ) : (
                                    dob
                                )}
                            </td>
                        </tr>
                    </tbody>
                </table>

                {isEdit ? (
                    <>
                        <button
                            onClick={() => {
                                setName(tempName);
                                setEmail(tempEmail);
                                setNumber(tempNumber);
                                setDOB(tempDOB);

                                localStorage.setItem(
                                    "loggedInUser",
                                    JSON.stringify({
                                        username: tempName,
                                        email: tempEmail,
                                        number: tempNumber,
                                        dob: tempDOB
                                    })
                                );

                                setIsEdit(false);
                            }}
                        >
                            Save
                        </button>

                        <button
                            onClick={() => {
                                setIsEdit(false);
                            }}
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => {
                            setIsEdit(true);
                            setTempName(name);
                            setTempEmail(email);
                            setTempNumber(number);
                            setTempDOB(dob);
                        }}
                    >
                        Edit
                    </button>
                )}
             
            </div>
            
        </div>
        </>
    );
};

export default Infouser;
