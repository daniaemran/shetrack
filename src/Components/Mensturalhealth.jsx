import React, { useState, useEffect } from "react";
import Cardblog from "./Cardblog";
import "./Cardblog.css";

const Mensturalhealth = () => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const storedBlogs = JSON.parse(localStorage.getItem("mensturalBlogs")) || [];
        setBlogs(storedBlogs);
    }, []);

    return (
        <>
            <div className="cards-container">
                {blogs.length === 0 && <p>No blogs added yet</p>}
                {blogs.map((blog, index) => (
                    <Cardblog
                        key={index}
                        heading={blog.heading}
                        content={blog.content}
                    />
                ))}
            </div>
        </>
    )
}

export default Mensturalhealth;
