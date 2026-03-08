"use client";

import { Bell, FileText } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-white  shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Left Section */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-lg" style={{ backgroundColor: 'rgb(230, 220, 240)' }}>
              <FileText className="w-5 h-5" style={{ color: 'rgb(102, 0, 148)' }} />
            </div>
            <h1 className="text-lg font-semibold text-gray-800">
              Resume Builder
            </h1>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">

            {/* Auto Saved Badge */}
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Auto-saved
            </div>

            {/* Notification Icon */}
            <button className="text-gray-600 hover:text-gray-800">
              <Bell className="w-5 h-5" />
            </button>

            {/* Profile Avatar */}
            <div className="w-9 h-9 rounded-full bg-orange-200 flex items-center justify-center text-sm font-medium text-gray-700">
              SM
            </div>

          </div>

        </div>
      </div>
    </nav>
  );
}
