import React, { useState } from "react";
import Pagination from "./Pagination";

const reports = [
  {
    id: 2001,
    reportedUser: "Maria Gomez",
    reportedBy: "John Smith",
    reportType: ["HARASSMENT", "INAPPROPRIATE MESSAGES"],
    status: "ACTIVE",
    signUpDate: "8th June 2004",
    description:
      "This user keeps sending me inappropriate messages even after I asked them to stop. They are making me uncomfortable, and I would like their account reviewed.",
    dateSubmitted: "Jan 15, 2014",
  },
  {
    id: 2002,
    reportedUser: "Sarah Johnson",
    reportedBy: "Mike Brown",
    reportType: ["FAKE PROFILE"],
    status: "PENDING",
    signUpDate: "8th June 2004",
    description: "This user is pretending to be someone they are not.",
    dateSubmitted: "Feb 22, 2014",
  },
  {
    id: 2003,
    reportedUser: "Alex Wilson",
    reportedBy: "Emma Davis",
    reportType: ["SPAM", "HARASSMENT"],
    status: "UNDER REVIEW",
    signUpDate: "12th March 2005",
    description:
      "User is sending spam messages and harassing other users in group chats.",
    dateSubmitted: "Mar 10, 2014",
  },
];

const statusStyles = {
  PENDING: "text-yellow-600 bg-yellow-100",
  "UNDER REVIEW": "text-orange-600 bg-orange-100",
  RESOLVED: "text-green-600 bg-green-100",
  ACTIVE: "text-emerald-600 bg-emerald-100",
  SUSPENDED: "text-red-600 bg-red-100",
};

const getAvatarUrl = (name, isReportedUser = false) => {
  const baseUrl = "https://ui-avatars.com/api/?";
  const params = new URLSearchParams({
    name,
    background: isReportedUser ? "ff5722" : "2196f3",
    color: "fff",
    size: "32",
    rounded: "true",
    bold: "true",
  });
  return baseUrl + params.toString();
};

const ReportTable = () => {
  const [selectedReport, setSelectedReport] = useState(null);

  const handleRowClick = (report) => {
    setSelectedReport(report);
  };

  const closeModal = () => {
    setSelectedReport(null);
  };

  return (
    <div className="relative min-h-screen bg-gray-50">
      <div className="p-6 bg-white rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            placeholder="Search here..."
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-300"
          />
          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded-md bg-gray-100 hover:bg-gray-200 transition-colors">
              Status
            </button>
            <button className="px-4 py-2 border rounded-md bg-gray-100 hover:bg-gray-200 transition-colors">
              Report Type
            </button>
          </div>
        </div>

        <table className="w-full table-auto text-sm text-left">
          <thead>
            <tr className="text-gray-500 border-b">
              <th className="py-2 px-4">Reported User</th>
              <th className="py-2 px-4">Reported By</th>
              <th className="py-2 px-4">Report Type</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Sign Up Date</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, idx) => (
              <tr key={report.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 flex items-center gap-2">
                  <img
                    src={getAvatarUrl(report.reportedUser, true)}
                    alt={report.reportedUser}
                    className="w-8 h-8 rounded-full"
                  />
                  <span>{report.reportedUser}</span>
                </td>
                <td className="py-3 px-4">
                  <span>{report.reportedBy}</span>
                </td>
                <td className="py-3 px-4">
                  {report.reportType.map((type, i) => (
                    <span
                      key={i}
                      className="inline-block mr-1 mb-1 px-2 py-1 bg-gray-200 text-gray-700 rounded-md text-xs"
                    >
                      {type}
                    </span>
                  ))}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-semibold ${
                      statusStyles[report.status]
                    }`}
                  >
                    {report.status}
                  </span>
                </td>
                <td className="py-3 px-4">{report.signUpDate}</td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => handleRowClick(report)}
                    className="text-xl text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded p-1 transition-colors"
                    title="View details"
                  >
                    ⋮
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination />
      </div>

      {/* Backdrop */}
      {selectedReport && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40"
          onClick={closeModal}
        />
      )}

      {/* Side Modal */}
      {selectedReport && (
        <div className="fixed top-0 right-0 h-full w-[400px] bg-white shadow-xl z-50 border-l border-gray-200 transform transition-transform duration-300 ease-in-out">
          <div className="p-6 h-full flex flex-col overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={closeModal}
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                ← Back to Reports
              </button>
              <span
                className={`text-xs px-2 py-1 rounded-md font-semibold ${
                  statusStyles[selectedReport.status]
                }`}
              >
                {selectedReport.status}
              </span>
            </div>

            <h2 className="text-lg font-bold mb-4">
              Report ID: #{selectedReport.id}
            </h2>

            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-1 font-medium">
                REPORTED USER
              </p>
              <div className="flex items-center gap-2">
                <img
                  src={getAvatarUrl(selectedReport.reportedUser, true)}
                  className="w-8 h-8 rounded-full"
                  alt={selectedReport.reportedUser}
                />
                <span className="font-medium">
                  {selectedReport.reportedUser}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-1 font-medium">
                REPORTED BY
              </p>
              <div className="flex items-center gap-2">
                <img
                  src={getAvatarUrl(selectedReport.reportedBy)}
                  className="w-8 h-8 rounded-full"
                  alt={selectedReport.reportedBy}
                />
                <span className="font-medium">{selectedReport.reportedBy}</span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 font-medium">
                DATE SUBMITTED
              </p>
              <p className="mt-1">{selectedReport.dateSubmitted}</p>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 font-medium">REPORT TYPE</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {selectedReport.reportType.map((type, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded-md"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-gray-500 mb-1 font-medium">
                REPORT DESCRIPTION
              </p>
              <p className="text-xs text-gray-800 leading-relaxed">
                {selectedReport.description}
              </p>
            </div>

            {/* Action buttons */}
            <div className="mt-auto space-y-2 inline-flex text-xs">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Pending
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                Under View
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                Resolved
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportTable;
