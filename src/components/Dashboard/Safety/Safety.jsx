import React from "react";
import ReportCategoryChart from "./ReportCategoryChart";
import StatsDashboard from "../Safety/StatCard";

const Safety = () => {
  return (
    <div>
      <StatsDashboard />
      <ReportCategoryChart />
    </div>
  );
};

export default Safety;
