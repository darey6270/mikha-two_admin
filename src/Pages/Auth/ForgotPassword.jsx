import React from "react";
import { FiX } from "react-icons/fi";
import { HiOutlineKey } from "react-icons/hi";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F5E8FF] to-[#C084FC] px-4">
      <div className="bg-white w-full max-w-sm rounded-xl shadow-lg p-6 relative text-center">
        {/* Close icon */}
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <FiX size={18} />
        </button>

        {/* Icon in circle */}
        <div className="flex justify-center mb-4">
          <div className="bg-purple-100 p-3 rounded-full">
            <HiOutlineKey size={28} className="text-purple-500" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Forgot password?
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          No worries, we'll send you reset instructions.
        </p>

        {/* Email Input */}
        <div className="text-left mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Reset Button */}
        <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-semibold py-2 rounded hover:opacity-90 transition">
          Reset Password
        </button>
      </div>
    </div>
  );
}
