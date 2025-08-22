import React from "react";

const locations = [
  { name: "Abu Dhabi", users: 2600, color: "bg-purple-800" },
  { name: "Sharja", users: 300, color: "bg-purple-600" },
  { name: "Al Ain", users: 290, color: "bg-purple-500" },
  { name: "Ajman", users: 260, color: "bg-purple-300" },
];

const maxUsers = Math.max(...locations.map((loc) => loc.users));

export default function TopLocations() {
  return (
    <div className="bg-[#F8FAFC] p-6 rounded-xl shadow-sm w-full ">
      {/* Heading */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">
        Top Locations
      </h2>
      <p className="text-sm text-gray-500 mb-6">Most popular cities</p>

      {/* Bars */}
      <div className="space-y-3">
        {locations.map((loc, idx) => {
          const widthPercent = (loc.users / maxUsers) * 100;

          return (
            <div
              key={idx}
              className="relative bg-transparent rounded-lg overflow-hidden h-8"
            >
              <div
                className={`absolute top-0 left-0 h-full ${loc.color} rounded-md`}
                style={{ width: `${widthPercent}%` }}
              />
              <div className="relative z-10 flex justify-between items-center h-full px-3 text-sm text-white font-medium">
                <span>{loc.name}</span>
                <span className="text-xs text-purple-700 font-semibold">
                  {loc.users.toLocaleString()} USERS
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
