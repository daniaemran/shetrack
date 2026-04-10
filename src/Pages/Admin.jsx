import React from "react";
import Adminnav from "../Components/Adminnav";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Adminmain from "../Components/Adminmain";
const Admin=()=>{
    return(
        <>
        <Navbar/>
        <Adminnav/>
          <Adminmain/>
        <Footer/>
      
        </>
    )
}
export default Admin