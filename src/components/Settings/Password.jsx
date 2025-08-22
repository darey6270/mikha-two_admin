import React, { useState } from "react";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const Password = () => {
  const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">
        Update Password
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Enter your current password to make update
      </p>

      {/* Current Password */}
      <div className="mb-4 relative">
        <label className="block text-sm text-gray-700 mb-1">
          Current Password
        </label>
        <div className="flex items-center border rounded focus-within:ring-2 focus-within:ring-purple-500">
          <span className="px-3 text-gray-500">
            <FaLock />
          </span>
          <input
            type={currentPasswordVisible ? "text" : "password"}
            className="flex-1 py-2 px-2 focus:outline-none"
            placeholder="••••••••"
          />
          <button
            type="button"
            className="px-3 text-gray-500 hover:text-gray-700"
            onClick={() => setCurrentPasswordVisible(!currentPasswordVisible)}
          >
            {currentPasswordVisible ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* New Password */}
      <div className="mb-6 relative">
        <label className="block text-sm text-gray-700 mb-1">New Password</label>
        <div className="flex items-center border rounded focus-within:ring-2 focus-within:ring-purple-500">
          <span className="px-3 text-gray-500">
            <FaLock />
          </span>
          <input
            type={newPasswordVisible ? "text" : "password"}
            className="flex-1 py-2 px-2 focus:outline-none"
            placeholder="••••••••"
          />
          <button
            type="button"
            className="px-3 text-gray-500 hover:text-gray-700"
            onClick={() => setNewPasswordVisible(!newPasswordVisible)}
          >
            {newPasswordVisible ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between">
        <button className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-100">
          Cancel
        </button>
        <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
          Update Password
        </button>
      </div>
    </div>
  );
};

export default Password;
