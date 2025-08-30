import React, { useState } from "react";
import { Users, Settings, LogOut } from "lucide-react";

const Header = ({ themeColor, setThemeColor, onLogout }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <header className="flex justify-between items-center py-4 px-6 mb-6 bg-white rounded-lg shadow-sm relative">
      {/* Title */}
      <span className="text-xl font-semibold text-gray-800">EV Dashboard</span>

      {/* Right Side */}
      <div className="flex items-center space-x-4 relative">
        {/* Users */}
        <Users
          size={20}
          className="text-gray-500 hover:text-indigo-500 cursor-pointer"
        />

        {/* Settings with toggle color */}
        <div className="relative">
          <Settings
            size={20}
            onClick={() => setSettingsOpen(!settingsOpen)}
            className={`cursor-pointer transition-colors ${settingsOpen ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-500'}`}
          />
          {/* Settings Dropdown */}
          {settingsOpen && (
            <div className="absolute top-10 right-0 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
              <div className="px-4 py-2 text-sm text-gray-500 font-medium border-b border-gray-100">
                Change Theme
              </div>
              <div className="flex p-2 space-x-2">
                <button
                  onClick={() => setThemeColor('indigo')}
                  className="w-8 h-8 rounded-full bg-indigo-600 border-2 border-transparent hover:border-indigo-800 transition-all"
                ></button>
                <button
                  onClick={() => setThemeColor('green')}
                  className="w-8 h-8 rounded-full bg-green-600 border-2 border-transparent hover:border-green-800 transition-all"
                ></button>
                <button
                  onClick={() => setThemeColor('red')}
                  className="w-8 h-8 rounded-full bg-red-600 border-2 border-transparent hover:border-red-800 transition-all"
                ></button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div
          className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm cursor-pointer"
          onClick={() => setProfileOpen(!profileOpen)}
        >
          JD
        </div>

        {/* Dropdown */}
        {profileOpen && (
          <div className="absolute top-14 right-0 w-40 bg-white border rounded-lg shadow-lg py-2 z-50">
            <div className="px-4 py-2 text-gray-800 font-medium">John Doe</div>
            <button
              onClick={onLogout}
              className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              <LogOut size={16} className="mr-2" />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;