import React, { useState } from "react";
import "./WAtertracker.css"; 

const WaterTracker = () => {
  const [waterLevel, setWaterLevel] = useState(0); 
 const[display,setDisplay]=useState("")
  const[count,setCount]=useState(0)

  return (
    <div className="tracker-container">
     <div className="subcontainer">
       <div className="cup">
        <div
          className="water"
          style={{ height: `${waterLevel}%` }}
        ></div>
      </div>
      <button onClick={() => {
    if (waterLevel < 100)
        {
 setWaterLevel(waterLevel + 12.5);
 setCount(count+1)
        } 
        if(waterLevel>=100){
            setDisplay("congratulations you completed your daily water intake")
        }
  }}>Add Glass</button>
      <h1>{display}</h1>
      <h3>{count} /8 Glass</h3>

     </div>
    </div>
  );
};

export default WaterTracker;
