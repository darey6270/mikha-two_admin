import { FaTachometerAlt, FaFileAlt, FaUsers, FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Logo from "../../assets/Logo.png";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded hover:bg-purple-600 ${
      isActive ? "bg-purple-800" : ""
    }`;

  const reportLinkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-2 rounded hover:bg-purple-600 ${
      isActive ? "bg-purple-800" : ""
    }`;

  return (
    <div className="h-screen  hidden w-80 bg-purple-700 text-white lg:flex flex-col justify-between">
      {/* Logo */}
      <div>
        <div className="px-6 py-4">
          <img src={Logo} alt="Logo" className="h-16" />
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-1 px-2">
          <NavLink to="/Dashboard" className={linkClass}>
            <FaTachometerAlt />
            Dashboard
          </NavLink>

          <NavLink to="/ReportMgt" className={reportLinkClass}>
            <div className="flex items-center gap-3">
              <FaFileAlt />
              Report Management
            </div>
            {/* <span className="text-sm bg-white text-purple-700 font-bold rounded-full px-2">
              10
            </span> */}
          </NavLink>

          <NavLink to="/UserMgt" className={linkClass}>
            <FaUsers />
            User Management
          </NavLink>

          <NavLink to="/Settings" className={linkClass}>
            <FaCog />
            Settings
          </NavLink>
        </nav>
      </div>

      {/* User Info */}
      <div className="px-4 py-4 border-t border-purple-600 flex items-center gap-3">
        <div className="bg-purple-600 p-2 rounded-full">
          <FaUsers />
        </div>
        <div className="text-sm">
          <p className="font-medium">Olivia Rhye</p>
          <p className="text-purple-200 text-xs">olivia@milkha.com</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
