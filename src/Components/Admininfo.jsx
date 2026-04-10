import React, { useState } from "react";
import Admin from "../assets/admin.webp";
import "./Admininfo.css";

const Admininfo = () => {
    const [name, setName] = useState("Dania");
    const [dob, setDOB] = useState("23 March 2005");
    const [number, setNumber] = useState("0334-778986");
    const [email, setEmail] = useState("daniya@gmail.com");

    const [isEdit, setIsEdit] = useState(false);
    const [tempName, setTempName] = useState("");
    const [tempDOB, setTempDOB] = useState("");
    const [tempNumber, setTempNumber] = useState("");
    const [tempEmail, setTempEmail] = useState("");

    return (
        <>
            <div className="adminprofile">
                <div className="image">
                    <img src={Admin} alt="" />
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
        </>
    );
};

export default Admininfo;
