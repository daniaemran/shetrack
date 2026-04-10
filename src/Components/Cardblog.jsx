import React from "react";
import "./Cardblog.css"
const Cardblog=(props)=>{
    return(
<>
<div className="card">
<h1>{props.heading}</h1>
<p>{props.content}</p>
</div>
</>

    )
}
export default Cardblog