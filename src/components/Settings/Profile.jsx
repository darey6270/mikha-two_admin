import React, { useState } from "react";
import { FaUserCircle } from "react-icons/fa";

const Profile = () => {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImage(null);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">
        Profile Settings
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        These are your personal details
      </p>

      <div className="flex items-center space-x-4 mb-6">
        {image ? (
          <img
            src={image}
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover border"
          />
        ) : (
          <FaUserCircle className="w-16 h-16 text-gray-300" />
        )}

        <div className="">
          <p className="text-xs pl-2 pb-2">Upload Image</p>
          <div className=" inline-flex space-x-2">
            <input
              type="file"
              accept="image/png, image/jpeg"
              className="hidden"
              id="imageUpload"
              onChange={handleImageChange}
            />
            <label
              htmlFor="imageUpload"
              className="px-3 py-1 text-[10px] text-gray-500 border rounded cursor-pointer hover:bg-gray-700"
            >
              Change
            </label>
            <button
              onClick={removeImage}
              className="px-3 py-1 text-[10px] text-red-500 border border-red-300 rounded hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          placeholder="Placeholder text..."
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm text-gray-700 mb-1">Email</label>
        <input
          type="email"
          placeholder="Placeholder text..."
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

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

export default Profile;
