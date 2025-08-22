import React, { useState } from "react";
import Overview from "../../components/Dashboard/Overview/Overview";
import UserGrowth from "../../components/Dashboard/UserGrowth/UserGrowth";
import Safety from "../../components/Dashboard/Safety/Safety";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "growth", label: "User Growth & Engagement" },
    { id: "safety", label: "Safety" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "growth":
        return <UserGrowth />;
      case "safety":
        return <Safety />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white lg:px-12 px-4">
      {/* Tab */}
      <div className="w-full  mx-auto">
        {/* Tab buttons */}
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-sm font-medium text-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-4 text-center transition ${
                activeTab === tab.id
                  ? "bg-white text-gray-900 shadow-sm"
                  : "bg-gray-50 hover:bg-gray-100"
              } ${tab.id !== "safety" ? "border-r border-gray-200" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-4 bg-white border border-gray-200 rounded-lg">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
