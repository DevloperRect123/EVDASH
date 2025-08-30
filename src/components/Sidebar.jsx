import React from 'react';
import {
  Menu,
  LayoutDashboard,
  Users,
  Briefcase,
  User,
  Settings,
  LogIn,
  Clipboard,
  AlertCircle,
  ChevronDown,
  LogOut
} from 'lucide-react';

const Sidebar = ({ activeItem, setActiveItem, onLogout, themeColor }) => {
  const navItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Customers', icon: Users },
    { name: 'Companies', icon: Briefcase },
    { name: 'Account', icon: User },
    { name: 'Settings', icon: Settings },
    { name: 'Login', icon: LogIn },
    { name: 'Register', icon: Clipboard },
    { name: 'Error', icon: AlertCircle },
  ];

  const sidebarBgColor = themeColor.sidebarBg;
  const headerBgColor = themeColor.headerBg;

  return (
    <aside className="hidden md:flex flex-col w-64 text-gray-200 h-screen p-6 fixed rounded-tr-lg rounded-br-lg shadow-lg" style={{ backgroundColor: sidebarBgColor }}>
      <div className="flex items-center text-xl font-bold text-white mb-8" style={{ backgroundColor: headerBgColor }}>
        <Menu size={24} className="mr-2" />
        EV Analytics
      </div>
      <div className="relative mb-6">
        <select className="appearance-none w-full bg-gray-700 border border-gray-600 text-white py-2 px-3 rounded-md pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent cursor-pointer">
          <option>Production</option>
          <option>Development</option>
          <option>Staging</option>
        </select>
        <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
      <nav className="flex-grow">
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="mb-2">
              <button
                onClick={() => setActiveItem(item.name)}
                className={`flex items-center w-full px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200
                  ${activeItem === item.name ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-gray-700 hover:text-gray-100'}`}
              >
                <item.icon size={20} className="mr-3" />
                {item.name}
              </button>
            </li>
          ))}
          <li className="mb-2">
            <button
              onClick={onLogout}
              className="flex items-center w-full px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-gray-700 hover:text-gray-100"
            >
              <LogOut size={20} className="mr-3" />
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;