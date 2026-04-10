import React, { useState, useEffect } from "react";
import "./BMI.css"
const BMI = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("bmiData"));
    if (savedData) {
      setWeight(savedData.weight);
      setHeight(savedData.height);
      setBmi(savedData.bmi);
      setCategory(savedData.category);
    }
  }, []);

  const calculateBMI = () => {
    if (!weight || !height) {
      setError("Enter value");
      return;
    }
    setError("");

    const meterHeight = height / 100;
    const bmiV = (weight / (meterHeight * meterHeight)).toFixed(2);
    setBmi(bmiV);

    let cat = "";
    if (bmiV < 18.5) 
      {
        cat = "Underweight";
        }
    else if (bmiV < 25) {
      cat = "Normal weight";
    }
    else if (bmiV < 30) {
      cat = "Overweight";
    }
    else cat = "Obese";
    setCategory(cat);

    localStorage.setItem(
      "bmiData",
      JSON.stringify({ weight, height, bmi: bmiV, category: cat })
    );
  };

  return (
    <div className="BMI">
      <h2>BMI Calculator</h2>
      <input
        type="number"
        placeholder="Weight in kg"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <button onClick={calculateBMI}>Calculate</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {bmi && !error && (
        <p>
          Your BMI: {bmi} — {category}
        </p>
      )}
    </div>
  );
};

export default BMI;
