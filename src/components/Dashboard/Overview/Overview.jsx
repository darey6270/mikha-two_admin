import React from "react";
import DashboardStats from "./Stats";
import MostLikedProfiles from "./MostLikedProfiles";
import TopLocations from "./TopLocations";

const Overview = () => {
  return (
    <div>
      <DashboardStats />
      <MostLikedProfiles />
      <TopLocations />
    </div>
  );
};

export default Overview;
