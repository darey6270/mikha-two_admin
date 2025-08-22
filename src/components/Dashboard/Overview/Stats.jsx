import React from "react";
import { HiOutlineUser } from "react-icons/hi";

const stats = [
  { label: "Total Users", value: 284 },
  { label: "Active Users", value: 14 },
  { label: "Total Matches", value: 14 },
  { label: "Reports", value: 14 },
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map((item, idx) => (
        <div
          key={idx}
          className="bg-[#F8FAFC] rounded-lg p-4 flex flex-col space-y-2 shadow-sm"
        >
          <div className="flex items-center space-x-2">
            <div className="bg-purple-500 p-2 rounded-full text-white">
              <HiOutlineUser size={18} />
            </div>
            <span className="text-sm text-gray-700 font-medium">
              {item.label}
            </span>
          </div>
          <div className="text-xl font-bold text-gray-900">{item.value}</div>
        </div>
      ))}
    </div>
  );
}
