import React, { useState, useEffect } from "react";
import fight from "../assets/fight.webp";
import "./Mainmood.css";
import Footer from "./Footer";
const Mainmood = () => {
  const [mood, setMood] = useState("");
  const [intensity, setIntensity] = useState("");
  const [journal, setJournal] = useState("");
  const [datepick, setDatepick] = useState("");
  const [track, setTrack] = useState(() => JSON.parse(localStorage.getItem("trackData")) || []);
  const [showJokes, setShowJokes] = useState(false);
 const [jokeIndex, setJokeIndex] = useState(0);
  const menJokes = [
    "When life gives you lemon squeeze them into man's eye",
    "Women handles cramps , bloating , mood swings 9 months pregnancy ,Men handles...cold While saying : Mard ko dard nahi hota  ",
    "Men says that women took there hoodies while they took women's mental health & the list goes on",
    "What do man & women have incommon? they dont trust men"
  ];

  useEffect(() => {
    localStorage.setItem("trackData", JSON.stringify(track));
  }, [track]);

  return (
    <>
      <div className="moodcontainer">
        <div className="mainmood">
          <h1 className="moodh1">"Track Your Emotions So You Don’t Punch Anyone"</h1>
          <img src={fight} alt="" className="moodimg" />
        </div>

        <div className="moodinputs">
          <div className="moodinput">
            <label>Select Your Current mood</label>
            <select value={mood} onChange={(e) => setMood(e.target.value)}>
              <option value="">--Select--</option>
              <option value="Happy">Happy</option>
              <option value="Angry">Angry</option>
              <option value="Sad">Sad</option>
            </select>
          </div>

          <div className="intensityinput">
            <label>Select Intensity</label>
            <input type="number" max="5" min="0" value={intensity} onChange={(e) => setIntensity(e.target.value)} />
          </div>

          <div className="journalinput">
            <label>Start journaling</label>
            <textarea value={journal} onChange={(e) => setJournal(e.target.value)}></textarea>
          </div>

          <div className="dateinput">
            <label>Date</label>
            <input type="date" value={datepick} onChange={(e) => setDatepick(e.target.value)} />
          </div>
        </div>

        <button onClick={() => {
          setTrack([...track, { m: mood, i: intensity, j: journal, d: datepick }]);
          setMood(""); 
          setIntensity(""); 
          setJournal(""); 
          setDatepick(""); 
          setShowJokes(mood === "Sad");
        }}>Submit</button>

        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Mood</th>
              <th>Intensity</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {track.map((val, index) => (
              <tr key={index}>
                <td>{val.d}</td>
                <td>{val.m}</td>
                <td>{val.i}</td>
                <td>{val.j}</td>
                <td>
                  <button onClick={() => setTrack(track.filter((_, i) => i !== index))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

     

{showJokes && (
  <div className="jokesDiv">
    <h3>Here are some men jokes to cheer you up:</h3>
    <p>{menJokes[jokeIndex]}</p>
    <button
      onClick={() => {
        setJokeIndex((prev) => (prev + 1) % menJokes.length); 
      }}
    >
      Next
    </button>
  </div>
)}

      </div>
      <Footer/>
    </>
  );
};

export default Mainmood;
