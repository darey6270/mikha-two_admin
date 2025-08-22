import React from "react";
import UsersTable from "../../components/UserMgt/UsersTable";

const UserMgt = () => {
  return (
    <div className="lg:px-12 px-4 py-12">
      <h1 className="text-2xl font-bold">User Management</h1>
      <UsersTable />
    </div>
  );
};

export default UserMgt;
