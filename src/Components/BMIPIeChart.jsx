import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement } from "chart.js";

ChartJS.register(ArcElement);

const BMIPieChart = () => {
  const [bmi, setBmi] = useState(0);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("bmiData"));
    if (savedData) setBmi(Number(savedData.bmi));
  }, []);

  const data = {
    labels: ["BMI", "Remaining"],
    datasets: [
      {
        data: [bmi, 50 - bmi],
        backgroundColor: ["#36A2EB", "#E0E0E0"]
      }
    ]
  };

  return (
  <>
    <h2>BMI Overview</h2>
    <div style={{ maxWidth: "300px", margin: "0 auto" }}>
      <Pie data={data} />
    </div>
  </>
  );
};

export default BMIPieChart;
