import React, { useState } from "react";
import Password from "../../components/Settings/Password";
import Users from "../../components/Settings/Users";
import Profile from "../../components/Settings/Profile";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "users", label: "Users" },
    { id: "password", label: "Password" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <Profile />;
      case "users":
        return <Users />;
      case "password":
        return <Password />;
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
              } ${tab.id !== "profile" ? "border-r border-gray-200" : ""}`}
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
};

export default Settings;
