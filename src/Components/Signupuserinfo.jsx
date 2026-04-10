import React, { useState, useEffect } from "react";
import "./Userinfo.css"
const SignupuserInfo = () => {
    const [newUsers, setNewUsers] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [tempUser, setTempUser] = useState("");
    const [tempPass, setTempPass] = useState("");

 

    useEffect(() => {
        const storedNew = JSON.parse(localStorage.getItem("signupUsers")) || [];
        setNewUsers(storedNew);
    }, []);

    return (
        <>
          

           <div className="ucontainer">
            <div className="table">
                 <h2>Newly Registered Users</h2>
            {newUsers.length === 0 ? (
                <p>No users have signed up yet.</p>
            ) : (
                <table border="1" cellPadding="10" cellSpacing="0">
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Username</th>
                            <th>Password</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {newUsers.map((user, i) => (
                            <tr key={i}>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.phone}</td>
                                <td>{user.email}</td>
                                <td>
                                    {editIndex === i ? (
                                        <input value={tempUser} onChange={(e) => setTempUser(e.target.value)} />
                                    ) : (
                                        user.username
                                    )}
                                </td>
                                <td>
                                    {editIndex === i ? (
                                        <input value={tempPass} onChange={(e) => setTempPass(e.target.value)} />
                                    ) : (
                                        user.password
                                    )}
                                </td>
                                <td>
                                    <button onClick={() => {
                                        const newList = newUsers.filter((_, index) => index !== i);
                                        setNewUsers(newList);
                                        localStorage.setItem("signupUsers", JSON.stringify(newList));
                                        if(editIndex === i) setEditIndex(null);
                                    }}>Delete</button>

                                    {editIndex === i ? (
                                        <button onClick={() => {
                                            const newList = [...newUsers];
                                            newList[editIndex] = { 
                                                firstName: user.firstName,
                                                lastName: user.lastName,
                                                phone: user.phone,
                                                email: user.email,
                                                username: tempUser, 
                                                password: tempPass 
                                            };
                                            setNewUsers(newList);
                                            localStorage.setItem("signupUsers", JSON.stringify(newList));
                                            setEditIndex(null);
                                            setTempUser("");
                                            setTempPass("");
                                        }}>Save</button>
                                    ) : (
                                        <button onClick={() => {
                                            setEditIndex(i);
                                            setTempUser(user.username);
                                            setTempPass(user.password);
                                        }}>Edit</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            </div>
           </div>
        </>
    );
};

export default SignupuserInfo;
