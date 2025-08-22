import React, { useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <div className="relative">
      {/* Button to open menu */}
      <div
        className="py-6 w-full flex items-end justify-end px-4 lg:hidden cursor-pointer"
        onClick={toggleMenu}
      >
        <IoMdMenu className="text-2xl" />
      </div>

      {/* Menu bar */}
      {isOpen && (
        <div className="absolute right-4 top-16 bg-white shadow-md border rounded-md w-48 z-50">
          <ul className="flex flex-col text-sm">
            <li className="p-3 border-b hover:bg-gray-100">
              <Link to="/Dashboard" onClick={() => setIsOpen(false)}>
                Dashboard
              </Link>
            </li>
            <li className="p-3 border-b hover:bg-gray-100">
              <Link to="/ReportMgt" onClick={() => setIsOpen(false)}>
                Report Management
              </Link>
            </li>
            <li className="p-3 border-b hover:bg-gray-100">
              <Link to="/UserMgt" onClick={() => setIsOpen(false)}>
                User Management
              </Link>
            </li>
            <li className="p-3 hover:bg-gray-100">
              <Link to="/Settings" onClick={() => setIsOpen(false)}>
                Settings
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
