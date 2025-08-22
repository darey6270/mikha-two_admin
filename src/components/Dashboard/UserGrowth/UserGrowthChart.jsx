import React from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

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

const userGrowthData = [
  120, 100, 700, 300, 250, 980, 300, 150, 350, 700, 80, 1000,
];

const data = {
  labels: months,
  datasets: [
    {
      label: "New Users",
      data: userGrowthData,
      borderColor: "#8B5CF6", // Tailwind purple-500
      backgroundColor: "transparent",
      pointBorderColor: "#8B5CF6",
      pointBackgroundColor: "#fff",
      tension: 0.3,
      fill: false,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 250,
        color: "#555",
      },
    },
    x: {
      ticks: { color: "#555" },
      grid: {
        color: "#E5E7EB",
      },
    },
  },
};

export default function UserGrowthChart() {
  return (
    <div className="bg-[#F8FAFC] p-6 rounded-xl w-full ">
      <h2 className="text-md font-semibold text-gray-800 mb-1">User Growth</h2>
      <p className="text-sm text-gray-500 mb-4">New User signups over time</p>
      <div className="h-72">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
