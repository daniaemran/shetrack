import React, { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const PeriodGraph = () => {
  const [cycleData, setCycleData] = useState({
    periodDays: 0,
    fertileDays: 0,
    ovulationDays: 0,
    remainingDays: 0
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("periodTrackerData"));
    if (data) {
      const periodDays = Number(data.periodlength) || 0;
      const fertileDays = 6; // fertile window length
      const ovulationDays = 1; 
      const cycleLength = Number(data.cycle) || 28;
      const remainingDays = cycleLength - periodDays - fertileDays - ovulationDays;

      setCycleData({ periodDays, fertileDays, ovulationDays, remainingDays });
    }
  }, []);

  const data = {
    labels: ["Period", "Fertile Window", "Ovulation", "Rest of Cycle"],
    datasets: [
      {
        data: [
          cycleData.periodDays,
          cycleData.fertileDays,
          cycleData.ovulationDays,
          cycleData.remainingDays
        ],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#AA65CC"],
        borderColor: ["#fff"],
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: { legend: { position: "bottom" } }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Period Cycle Overview</h2>
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default PeriodGraph;
