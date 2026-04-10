import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BMI from "./BMI";
import Journal from "./Watertracker";
import MoodTracker from "../Pages/MoodTracker";
import "./Adminnav.css"
const Wellnesstoolnav = () => {
    const navigate = useNavigate();
    const [bmi, setBmi] = useState(false);
    const [journal, setJournal] = useState(false);

    return (
        <>
            <nav className='Adminnav'>
                <ul>
                    <li>
                        <a href="#" onClick={(e) => {
                            e.preventDefault();
                            navigate("/moodtracker");
                        }}>Mood Tracker</a>
                    </li>
                    <li>
                        <a href="#" onClick={() => {
                            setBmi(true);
                            setJournal(false);
                        }}>BMI Calculator</a>
                    </li>
                    <li>
                        <a href="#" onClick={() => {
                            setJournal(true);
                            setBmi(false);
                        }}>Journal</a>
                    </li>
                </ul>
            </nav>

            {bmi && <BMI />}
            {journal && <Journal />}
        </>
    );
};

export default Wellnesstoolnav;
