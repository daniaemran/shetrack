import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BMI from "./BMI";
import MoodTracker from "../Pages/MoodTracker";
import WaterTracker from "./Watertracker";
import Infouser from "./Infouser";
import "./Usernav.css"
const Usernav = () => {
    const navigate = useNavigate();

    const [bmi, setBmi] = useState(false);
    const [water, setWater] = useState(false);
    const [info, setInfo] = useState(false);

    const resetAll = () => {
        setBmi(false);
        setWater(false);
        setInfo(false);
    };

    return (
        <>
            <nav className='Usernav'>
                <ul>
                    <li>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate("/moodtracker"); }}>
                            Mood Tracker
                        </a>
                    </li>

                    <li>
                        <a href="#" onClick={() => { resetAll(); setBmi(true); }}>
                            BMI Calculator
                        </a>
                    </li>

                    <li>
                        <a href="#" onClick={() => { resetAll(); setWater(true); }}>
                            Water Tracker
                        </a>
                    </li>

                    <li>
                        <a href="#" onClick={() => { resetAll(); setInfo(true); }}>
                            User Info
                        </a>
                    </li>
                </ul>
            </nav>

            {bmi && <BMI />}
            {water && <WaterTracker />}
            {info && <Infouser />}
        </>
    );
};

export default Usernav;
