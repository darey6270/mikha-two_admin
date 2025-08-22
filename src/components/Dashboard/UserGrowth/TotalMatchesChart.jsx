import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register required Chart.js modules
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const yearlyData = {
  2025: [95, 40, 25, 80, 60, 50, 70, 35, 90, 85, 88, 92],
  2024: [40, 30, 20, 70, 80, 60, 75, 45, 70, 55, 60, 65],
  2023: [20, 25, 30, 50, 60, 40, 55, 30, 65, 50, 45, 70],
};

export default function TotalMatchesChart() {
  const [year, setYear] = useState("2025");

  const data = {
    labels: months,
    datasets: [
      {
        label: "Total Matches",
        data: yearlyData[year],
        backgroundColor: "#7C3AED", // Tailwind purple-600
        borderRadius: 6,
        barThickness: 20,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
        },
      },
      x: {
        grid: { display: false },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.raw} Matches`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-[#F8FAFC] p-6 rounded-xl w-full max-w-3xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-semibold text-gray-800">Total Matches</h2>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="text-sm border border-gray-300 rounded px-2 py-1 bg-white"
        >
          {Object.keys(yearlyData).map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {/* Chart */}
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
