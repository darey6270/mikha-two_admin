import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ActiveInactiveChart() {
  const data = {
    labels: ["Active Users", "Inactive Users"],
    datasets: [
      {
        data: [80, 20], // Example data: 80 active, 20 inactive
        backgroundColor: ["#7C3AED", "#C4B5FD"], // Purple + Light Purple
        borderWidth: 0,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-[#F8FAFC] p-6 rounded-xl w-full max-w-xs">
      <h2 className="text-sm font-semibold text-gray-800 mb-4">
        Active vs Inactive Users
      </h2>

      <div className="h-40 w-40 mx-auto relative">
        <Pie data={data} options={options} />
      </div>

      {/* Legend */}
      <div className="flex justify-center mt-4 space-x-6 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 bg-purple-600 rounded-full" />
          <span>Active Users</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 bg-purple-300 rounded-full" />
          <span>Inactive Users</span>
        </div>
      </div>
    </div>
  );
}
