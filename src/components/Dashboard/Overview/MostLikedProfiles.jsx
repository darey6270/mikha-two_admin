import React from "react";
import { FiSearch } from "react-icons/fi";

const profiles = [
  { name: "Sarah Kate", likes: 2600, avatar: "https://i.pravatar.cc/40?img=1" },
  { name: "Sarah Kate", likes: 2000, avatar: "https://i.pravatar.cc/40?img=2" },
  { name: "Sarah Kate", likes: 1950, avatar: "https://i.pravatar.cc/40?img=3" },
  { name: "David Rahim", likes: 600, avatar: "https://i.pravatar.cc/40?img=4" },
];

const maxLikes = Math.max(...profiles.map((p) => p.likes));

export default function MostLikedProfiles() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm w-full ">
      {/* Title */}
      <div className="flex items-center space-x-2 mb-4">
        <FiSearch className="text-gray-500" />
        <h2 className="text-sm font-semibold text-gray-800">
          Most Liked Profiles
        </h2>
      </div>

      {/* List */}
      <div className="space-y-3">
        {profiles.map((profile, idx) => {
          const widthPercent = (profile.likes / maxLikes) * 100;

          return (
            <div
              key={idx}
              className="relative bg-gray-100 rounded-lg overflow-hidden"
            >
              {/* Bar Fill */}
              <div
                className="absolute inset-0 bg-gray-200 rounded-lg"
                style={{ width: `${widthPercent}%` }}
              />

              {/* Content */}
              <div className="relative z-10 flex items-center justify-between px-4 py-2">
                <div className="flex items-center space-x-2">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-800">
                    {profile.name}
                  </span>
                </div>
                <span className="text-xs font-semibold text-purple-500">
                  {profile.likes.toLocaleString()} LIKES
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
