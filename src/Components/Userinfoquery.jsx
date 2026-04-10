import React from "react";
import { useState } from "react";
import { useEffect } from "react";
const Userinfoquery = () => {
    const [queries, setQueries] = useState([]);

    useEffect(() => {
        const storedQueries = JSON.parse(localStorage.getItem("queries")) || [];
        setQueries(storedQueries);
    }, []);

    const handleDelete = (index) => {
        const newList = queries.filter((_, i) => i !== index);
        setQueries(newList);
        localStorage.setItem("queries", JSON.stringify(newList));
    };

    return (
      <>
            <h2>User Queries</h2>
            {queries.length === 0 ? (
                <p>No queries available.</p>
            ) : (
                <table border="1" cellPadding="10" cellSpacing="0">
                    <thead>
                        <tr>
                            <th>Query</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {queries.map((q, i) => (
                            <tr key={i}>
                                <td>{q}</td>
                                <td>
                                    <button onClick={() => {
                                        const newList = queries.filter((_, index) => index !== i);
                                        setQueries(newList);
                                        localStorage.setItem("queries", JSON.stringify(newList));
                                    }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
};

export default Userinfoquery;
