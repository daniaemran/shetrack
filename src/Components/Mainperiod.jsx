import React, { useState, useEffect } from "react";
import "./Mainperiod.css";
import Mainuser from "./Mainuser"
const Mainperiod = () => {

  const [startDate, setStartdate] = useState("");
    const [cycle, setCycle] = useState(null);
  const [periodlength, setPeriodlength] = useState("");
  const [nextperiod, setNextperiod] = useState("");
     const [ovolution, setOvulation] = useState("");
  const [periodend, setPeriodend] = useState("");
    const [fertileStart, setFertileStart] = useState("");
   const [fertileEnd, setFertileEnd] = useState("");
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("periodTrackerData"));
    if (savedData)
          {
      setStartdate(savedData.startDate);
         setCycle(savedData.cycle);
       setPeriodlength(savedData.periodlength);

      setNextperiod(savedData.nextperiod);
        setOvulation(savedData.ovolution);

      setPeriodend(savedData.periodend);
       setFertileStart(savedData.fertileStart);
      setFertileEnd(savedData.fertileEnd);
    }
  }, []);

  

  return (
    <>
      <div className="mainperiod">
        <h1>Track Your Periods with SheTrack</h1>

        <div className="startdate">
          <label>Start date</label>
          <input
            type="date"
                    placeholder="Enter your start date"
     value={startDate}
              onChange={(e) => {
                setStartdate(e.target.value)
            }}
          />
        </div>

<div className="averagecycle">
          <label>Average cycle</label>
          <input
               type="number"
            min="0"
               max="35"
                 value={cycle}
onChange={(e) => 
                {
                    setCycle(e.target.value)
            }
            }
          />
        </div>

<div className="averageperiod">
          <label>Average period days</label>
          <input
            type="number"
               value={periodlength}
            onChange={(e) =>{ 
                setPeriodlength(e.target.value)
            }
            }
          />
        </div>

        <button onClick={() => {
    const newdate = new Date(startDate);
        newdate.setDate(newdate.getDate() + Number(cycle));
const nextp = newdate.toISOString().split("T")[0];
       setNextperiod(nextp);
 const ovulate = new Date(startDate);
    ovulate.setDate(ovulate.getDate() + Number(cycle) - 14);
       const ovulateDateFormated = ovulate.toISOString().split("T")[0];
    setOvulation(ovulateDateFormated);
const periodEnddate = new Date(nextp);
          periodEnddate.setDate(periodEnddate.getDate() + Number(periodlength) - 1);
           const periodEndFormated = periodEnddate.toISOString().split("T")[0];
    setPeriodend(periodEndFormated);
         const fertileStartDate = new Date(ovulate);
            fertileStartDate.setDate(fertileStartDate.getDate() - 5);
 const fertileStartFormatted = fertileStartDate.toISOString().split("T")[0];
        setFertileStart(fertileStartFormatted);
    const fertileEndDate = new Date(ovulate);
                fertileEndDate.setDate(fertileEndDate.getDate() + 1);
           const fertileEndFormatted = fertileEndDate.toISOString().split("T")[0];
    setFertileEnd(fertileEndFormatted);


    localStorage.setItem(
      "periodTrackerData",
      JSON.stringify({
        startDate,
    cycle,
     periodlength,
        nextperiod: nextp,
    
    ovolution: ovulateDateFormated,
        periodend: periodEndFormated,
         fertileStart: fertileStartFormatted,
        fertileEnd: fertileEndFormatted
      })
    );
  }}>Calculate</button>

        <table className="period-table" border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Type</th>
                 <th>Date / Range</th>
            </tr>
              </thead>
              <tbody>
            <tr>
                 <td>Next Period</td>
              <td>{nextperiod}</td>
                </tr>
            <tr>
              <td>Ovulation Date</td>
         <td>{ovolution}</td>
            </tr>
            <tr>
                   <td>Period Window</td>
              <td>{nextperiod} - {periodend}</td></tr>
            <tr>
              <td>Fertile Window</td>
                   <td>{fertileStart} -{fertileEnd}</td>
               </tr>
</tbody>
        </table>
      </div>
  

    </>
  );
};

export default Mainperiod;
