import React from "react";
import { FiX } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";

export default function ResetLinkSent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F5E8FF] to-[#C084FC] px-4">
      <div className="bg-white w-full max-w-sm rounded-xl shadow-lg p-6 relative text-center">
        {/* Close icon */}
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <FiX size={18} />
        </button>

        {/* Mail icon in circle */}
        <div className="flex justify-center mb-4">
          <div className="bg-purple-100 p-3 rounded-full">
            <HiOutlineMail size={28} className="text-purple-500" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Reset Link Sent
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          We sent a password reset link to <br />
          <span className="text-gray-700 font-medium">adam@gmail.com</span>
        </p>

        {/* Reset Button */}
        <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-semibold py-2 rounded hover:opacity-90 transition mb-4">
          Reset Password
        </button>

        {/* Resend text */}
        <p className="text-xs text-gray-500">
          Didn't receive the email?{" "}
          <a href="#" className="text-purple-600 font-medium hover:underline">
            Click to resend
          </a>
        </p>
      </div>
    </div>
  );
}
