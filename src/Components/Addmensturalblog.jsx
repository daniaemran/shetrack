import React, { useState, useEffect } from "react";
import "./Cardblog.css";
import "./Editblog.css"
const Addmensturalblog = () => {
    const [blog, setBlog] = useState({ heading: "", content: "" });
    const [allBlogs, setAllBlogs] = useState([]);

    useEffect(() => {
        const storedBlogs = JSON.parse(localStorage.getItem("mensturalBlogs")) || [];
        setAllBlogs(storedBlogs);
    }, []);

    return (
        <>
            <div className="icontainer">
                <h2>Add Menstrual Health Blog</h2>
            <input 
                type="text" 
                value={blog.heading} 
                onChange={(e) => setBlog({ ...blog, heading: e.target.value })} 
                placeholder="Enter heading" 
            />
            <input 
                type="text" 
                value={blog.content} 
                onChange={(e) => setBlog({ ...blog, content: e.target.value })} 
                placeholder="Enter content" 
            />
            <button onClick={() => {
                if(!blog.heading.trim() || !blog.content.trim()) 
                {
                    return;
                }
                const updatedBlogs = [...allBlogs, blog];
                localStorage.setItem("mensturalBlogs", JSON.stringify(updatedBlogs));
                setAllBlogs(updatedBlogs);
                setBlog({ heading: "", content: "" });
            }}>Submit</button>

            <h2>Existing Blogs</h2>
            <div className="cards-container">
                {allBlogs.length === 0 && <p>No blogs added yet</p>}
                {allBlogs.map((b, index) => (
                    <div className="card" key={index}>
                        <h3>{b.heading}</h3>
                        <p>{b.content}</p>
                        <button onClick={() => {
                            const newBlogs = allBlogs.filter((_, i) => i !== index);
                            setAllBlogs(newBlogs);
                            localStorage.setItem("mensturalBlogs", JSON.stringify(newBlogs));
                        }}>Delete</button>
                    </div>
                ))}
            </div>
            </div>
        </>
    );
};

export default Addmensturalblog;
