import React, { useState, useEffect } from "react";

const LoginUserInfo = () => {
    const [logUsers, setLogUsers] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [tempUser, setTempUser] = useState("");
    const [tempPass, setTempPass] = useState("");

    useEffect(() => {
        const storedLog = JSON.parse(localStorage.getItem("users")) || [];
        setLogUsers(storedLog);
    }, []);

    return (
        <>
            <h2>Active Users</h2>
            {logUsers.length === 0 ? (
                <p>No users have logged in yet.</p>
            ) : (
                <table border="1" cellPadding="10" cellSpacing="0">
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>Password</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logUsers.map((user, i) => (
                            <tr key={i}>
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
                                        const newList = logUsers.filter((_, index) => index !== i);
                                        setLogUsers(newList);
                                        localStorage.setItem("users", JSON.stringify(newList));
                                        if(editIndex === i) setEditIndex(null);
                                    }}>Delete</button>

                                    {editIndex === i ? (
                                        <button onClick={() => {
                                            const newList = [...logUsers];
                                            newList[editIndex] = { username: tempUser, password: tempPass };
                                            setLogUsers(newList);
                                            localStorage.setItem("users", JSON.stringify(newList));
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
        </>
    );
};

export default LoginUserInfo;
