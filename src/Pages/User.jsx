import React  from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Mainuser from "../Components/Mainuser";
import Usernav from "../Components/Usernav";
// import PeriodGraph from "../Components/Chartuser";
// import BMIPieChart from "../Components/BmiPIeChart";
import Footer from "../Components/Footer";
const User=()=>{
    const Navigate=useNavigate();
return(
    <>
    <Navbar/>
<Usernav/>
<Mainuser/>
<Footer/>
    </>
)
}
export default User