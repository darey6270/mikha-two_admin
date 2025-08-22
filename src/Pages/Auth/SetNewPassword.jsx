import React, { useState } from "react";
import { FiX } from "react-icons/fi";
import { HiOutlineCheckCircle } from "react-icons/hi";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function SetNewPassword() {
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F5E8FF] to-[#C084FC] px-4">
      <div className="bg-white w-full max-w-sm rounded-xl shadow-lg p-6 relative text-center">
        {/* Close icon */}
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <FiX size={18} />
        </button>

        {/* Check icon in circle */}
        <div className="flex justify-center mb-4">
          <div className="bg-purple-100 p-3 rounded-full">
            <HiOutlineCheckCircle size={28} className="text-purple-500" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
          Set new Password
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Your new password must be different from previously used passwords.
        </p>

        {/* Password Field */}
        <div className="text-left mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword1 ? "text" : "password"}
              placeholder="********"
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword1(!showPassword1)}
            >
              {showPassword1 ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Must be at least 8 characters.
          </p>
        </div>

        {/* Confirm Password Field */}
        <div className="text-left mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword2 ? "text" : "password"}
              placeholder="********"
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword2(!showPassword2)}
            >
              {showPassword2 ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </span>
          </div>
        </div>

        {/* Reset Button */}
        <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-semibold py-2 rounded hover:opacity-90 transition">
          Reset Password
        </button>
      </div>
    </div>
  );
}
