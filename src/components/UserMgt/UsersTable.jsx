import React, { useState } from "react";
import { FaEllipsisV, FaSearch, FaLink } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import Pagination from "./Pagination";

const users = [
  {
    id: 1,
    name: "Maria Gomez",
    phone: "0904568291",
    email: "mariagomez@gmail.com",
    signup: "Jan 15, 2014",
    matches: 150,
    shortlisted: 10,
    completion: 20,
    status: "Active",
    reports: [
      { reporter: "Maria Gomez", date: "Nov 25, 2024, 10:00 AM" },
      { reporter: "Maria Gomez", date: "Nov 25, 2024, 10:00 AM" },
      { reporter: "Maria Gomez", date: "Nov 25, 2024, 10:00 AM" },
    ],
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const getStatusStyle = (status) => {
  switch (status.toLowerCase()) {
    case "active":
      return "bg-green-100 text-green-700";
    case "suspended":
      return "bg-orange-100 text-orange-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const UserTable = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = (user) => {
    setSelectedUser(user);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="relative">
      {/* Table */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center w-full max-w-md border rounded px-3 py-2">
            <FaSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search here..."
              className="w-full outline-none text-sm"
            />
          </div>
          <button className="ml-4 flex items-center gap-1 px-4 py-2 border rounded text-sm text-gray-600 hover:bg-gray-50">
            <FiFilter />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500 border-b">
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Contact Details</th>
                <th className="px-4 py-2">Sign Up Date</th>
                <th className="px-4 py-2">Number of Matches</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-800">
                      {user.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <div className="font-medium">{user.phone}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{user.signup}</td>
                  <td className="px-4 py-3 text-gray-700">{user.matches}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full inline-block ${getStatusStyle(
                        user.status
                      )}`}
                    >
                      {user.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => openDrawer(user)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <FaEllipsisV />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <Pagination />
        </div>
      </div>

      {/* Drawer (Side Modal) */}
      {isDrawerOpen && selectedUser && (
        <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto transition-transform duration-300">
          <div className="p-6 space-y-4 relative">
            {/* Close */}
            <button
              onClick={closeDrawer}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 text-xl"
            >
              &times;
            </button>

            {/* Profile Header */}
            <div className="flex items-center gap-4">
              <img
                src={selectedUser.avatar}
                alt={selectedUser.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold">{selectedUser.name}</h3>
              </div>
            </div>

            {/* Contact Info */}
            <div className="text-sm text-gray-700 space-y-2 pt-2">
              <div>
                <p className="text-xs text-gray-500">PHONE NUMBER</p>
                <div className="flex items-center justify-between">
                  <span>{selectedUser.phone}</span>
                  <FaLink className="text-gray-400 text-xs" />
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">EMAIL ADDRESS</p>
                <div className="flex items-center justify-between">
                  <span>{selectedUser.email}</span>
                  <FaLink className="text-gray-400 text-xs" />
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">SIGN UP DATE</p>
                <div className="flex items-center justify-between">
                  <span>{selectedUser.signup}</span>
                  <FaLink className="text-gray-400 text-xs" />
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">ACCOUNT STATUS</p>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full inline-block ${getStatusStyle(
                    selectedUser.status
                  )}`}
                >
                  {selectedUser.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Analytics */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Analytics
              </h4>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-lg font-bold">{selectedUser.matches}</p>
                  <p className="text-xs text-gray-500">User’s Total Matches</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-lg font-bold">
                    {selectedUser.shortlisted}
                  </p>
                  <p className="text-xs text-gray-500">Shortlisted Profiles</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-lg font-bold">
                    {selectedUser.completion}%
                  </p>
                  <p className="text-xs text-gray-500">Profile Completion</p>
                </div>
              </div>
            </div>

            {/* Reports */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Reported Issues & Warnings
              </h4>
              <div className="overflow-auto max-h-40">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-500 text-xs border-b">
                      <th className="py-2 text-left">Reported By</th>
                      <th className="py-2 text-left">Date Reported</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedUser.reports.map((r, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-2">{r.reporter}</td>
                        <td className="py-2 text-gray-500">{r.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTable;
