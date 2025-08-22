// layouts/DashboardLayout.jsx
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { IoMdMenu } from "react-icons/io";
import Header from "./Header";

const DashboardLayout = ({ children }) => (
  <div className="inline-flex w-full h-[100vh] overflow-y-hidden">
    <Sidebar />
    <main className="w-full">
      <Header />
      <div className="overflow-y-auto h-screen py-12">
        <Outlet />
        <div className="h-32" />
      </div>
    </main>
  </div>
);

export default DashboardLayout;
