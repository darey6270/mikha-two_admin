import React, { useState } from "react";
import { FaFileExport, FaEllipsisV, FaUserCircle } from "react-icons/fa";

const teamMembers = [
  {
    id: 1,
    name: "Maria Gomez",
    email: "maria@gmail.com",
    dateAdded: "Nov 25, 2024, 10:00 AM",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Maria Gomez",
    email: "maria@gmail.com",
    dateAdded: "Nov 25, 2024, 10:00 AM",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Maria Gomez",
    email: "maria@gmail.com",
    dateAdded: "Nov 25, 2024, 10:00 AM",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const Users = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 bg-white rounded-lg shadow-md">
      {/* Left Panel */}
      <div className="md:w-1/4">
        <h3 className="text-lg font-semibold text-gray-800">Team Members</h3>
        <p className="text-sm text-gray-500 mb-4">
          Invite your colleagues to work faster and collaborate together.
        </p>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-100 text-gray-700">
            <FaFileExport />
            Export CSV
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 text-sm text-white bg-purple-600 rounded hover:bg-purple-700"
          >
            Add new Admin
          </button>
        </div>
      </div>

      {/* Right Panel - Table */}
      <div className="md:w-3/4">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-gray-500">
              <tr className="border-b">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Date Added</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-800">
                      {member.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{member.email}</td>
                  <td className="px-4 py-3 text-gray-700">
                    {member.dateAdded}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-gray-500 hover:text-gray-700">
                      <FaEllipsisV />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm relative">
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-xl"
            >
              &times;
            </button>

            {/* Avatar */}
            <div className="flex justify-center mb-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <FaUserCircle className="text-purple-500 text-3xl" />
              </div>
            </div>

            <h2 className="text-center text-lg font-semibold mb-1">
              Add Admin
            </h2>
            <p className="text-sm text-center text-gray-500 mb-4">
              Share the load—add a new admin to keep things running smoothly!
            </p>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={() => setShowModal(false)}
                className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
