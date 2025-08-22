import React from "react";
import TotalMatchesChart from "./TotalMatchesChart";
import ActiveInactiveChart from "./ActiveInactiveChart";
import UserGrowthChart from "./UserGrowthChart";

const UserGrowth = () => {
  return (
    <div>
      <div className="grid lg:grid-cols-3">
        <div className="col-span-2">
          <TotalMatchesChart />
        </div>
        <div>
          <ActiveInactiveChart />
        </div>
      </div>
      <div className="">
        <UserGrowthChart />
      </div>
    </div>
  );
};

export default UserGrowth;
