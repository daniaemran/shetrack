import React, { useState, useEffect } from "react";
import Cardblog from "./Cardblog";
import "./Cardblog.css";

const Skincare = () => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const storedBlogs = JSON.parse(localStorage.getItem("skinBlogs")) || [];
        setBlogs(storedBlogs);
    }, []);

    return (
        <>
            <div className="cards-container">
             
                {blogs.map((blog) => (
                    <Cardblog
                      
                        heading={blog.heading}
                        content={blog.content}
                    />
                ))}
            </div>
        </>
    )
}

export default Skincare;
