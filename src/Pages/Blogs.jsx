import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Blognav from "../Components/Blognav";    
import Queries from "../Components/Queries";   
import blogimg from "../assets/3girl.webp"   
import "../Components/Blog.css"
const Blogs=()=>{
    return(

<>

<Navbar/>
<Blognav/>
<img className="girl"src={blogimg} alt="" />
<Queries/>
<Footer/>
</>

    )
}
export default Blogs