import React from "react";
import scootyGirl from "../assets/girl.webp"; 
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import "./Footer.css"
const Footer=()=>{
    return(
        <>
      <div className="foot">
      <img src={scootyGirl} alt="Girl on scooty" className="footer-scooty" />
  </div>
          <footer>
            <p>© 2024 She Track. All rights reserved.</p>
              <div className="icons">
      <a href="https://instagram.com" target="_blank"><FaInstagram /></a>
      <a href="https://facebook.com" target="_blank"><FaFacebook /></a>
      <a href="mailto:yourgmail@gmail.com"><MdEmail /></a>
    </div>
        </footer>
    
        </>
    )
}
export default Footer