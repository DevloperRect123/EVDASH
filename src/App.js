import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';
import {
  Users, Settings, Car, Factory, BatteryCharging, Fuel, Gauge,
  LogOut, User, Lock, Mail, Menu 
} from 'lucide-react';
import InfoCard from './components/InfoCard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ManufacturerBarChart from './components/charts/ManufacturerBarChart';
import EVTypePieChart from './components/charts/EVTypePieChart';
import YearlyTrendLineChart from './components/charts/YearlyTrendLineChart';
import CountyBarChart from './components/charts/CountyBarChart';


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
     
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        onLogin(user);
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-indigo-100">
            <Lock className="h-6 w-6 text-indigo-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors duration-200"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
          
          <div className="text-center pt-4">
            <a href="/signup" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200">
              Don't have an account? Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

const Signup = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      setLoading(false);
      return;
    }

    try {
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.find(u => u.email === email)) {
        setError('User with this email already exists');
        setLoading(false);
        return;
      }
      
      const newUser = { email, password };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      onLogin(newUser);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-indigo-100">
            <User className="h-6 w-6 text-indigo-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                autoComplete="new-password"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors duration-200"
            >
              {loading ? 'Creating account...' : 'Sign up'}
            </button>
          </div>
          
          <div className="text-center pt-4">
            <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200">
              Already have an account? Sign in
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};


const ProtectedRoute = ({ children }) => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const location = useLocation();
  
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  return children;
};


const processData = async () => {
  try {
    const response = await fetch('Electric_Vehicle_Population_Data.csv');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const csvText = await response.text();

    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(header => header.trim());

    const data = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      
      const values = [];
      let inQuote = false;
      let currentValue = '';
      for (let char of line) {
        if (char === '"') {
          inQuote = !inQuote;
        } else if (char === ',' && !inQuote) {
          values.push(currentValue.trim());
          currentValue = '';
        } else {
          currentValue += char;
        }
      }
      values.push(currentValue.trim());

      const entry = {};
      headers.forEach((header, index) => {
        entry[header] = values[index] ? values[index].replace(/^"|"$/g, '') : '';
      });

    
      if (entry['Model Year']) entry['Model Year'] = parseInt(entry['Model Year'], 10);
      if (entry['Electric Range']) entry['Electric Range'] = parseInt(entry['Electric Range'], 10);
      if (entry['Base MSRP']) entry['Base MSRP'] = parseInt(entry['Base MSRP'], 10);
      if (entry['Legislative District']) entry['Legislative District'] = parseInt(entry['Legislative District'], 10);

      data.push(entry);
    }
    return data;
  } catch (error) {
    console.error('Error loading CSV data:', error);
    throw error;
  }
};

const getTopMakes = (data) => {
  const makeCount = {};
  data.forEach(vehicle => {
    const make = vehicle.Make;
    if (make) makeCount[make] = (makeCount[make] || 0) + 1;
  });
  return Object.entries(makeCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));
};

const getVehicleTypeData = (data) => {
  const typeCount = {};
  data.forEach(vehicle => {
    const type = vehicle['Electric Vehicle Type'];
    if (type) typeCount[type] = (typeCount[type] || 0) + 1;
  });
  return Object.entries(typeCount).map(([type, count]) => ({ type, count }));
};

const getYearlyTrends = (data) => {
  const yearCount = {};
  data.forEach(vehicle => {
    const year = vehicle['Model Year'];
    if (year && !isNaN(year) && year > 1900 && year < 2100) {
      yearCount[year] = (yearCount[year] || 0) + 1;
    }
  });
  return Object.entries(yearCount)
    .sort(([a], [b]) => parseInt(a, 10) - parseInt(b, 10))
    .map(([year, count]) => ({ year: parseInt(year, 10), count }));
};

const getTopCounties = (data) => {
  const countyCount = {};
  data.forEach(vehicle => {
    const county = vehicle.County;
    if (county) countyCount[county] = (countyCount[county] || 0) + 1;
  });
  return Object.entries(countyCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));
};

const getAverageElectricRange = (data) => {
  let totalRange = 0;
  let count = 0;
  data.forEach(vehicle => {
    const range = vehicle['Electric Range'];
    if (range && !isNaN(range) && range > 0) {
      totalRange += range;
      count++;
    }
  });
  return count > 0 ? (totalRange / count).toFixed(0) : 'N/A';
};

const Dashboard = ({ onLogout, themeColor, setThemeColor }) => {
  const [activeItem, setActiveItem] = useState('Overview');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    totalEVs: 0,
    topEVManufacturer: 'N/A',
    bevShare: 0,
    phevShare: 0,
    evManufacturersData: [],
    evTypeDistributionData: [],
    yearlyEVData: [],
    topCountyData: [],
    averageElectricRange: 'N/A',
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const rawRecords = await processData();

        const totalEVs = rawRecords.length;

        const manufacturerCounts = rawRecords.reduce((acc, record) => {
          if (record['Make']) acc[record['Make']] = (acc[record['Make']] || 0) + 1;
          return acc;
        }, {});
        let topEVManufacturer = 'N/A';
        let maxCount = 0;
        for (const make in manufacturerCounts) {
          if (manufacturerCounts[make] > maxCount) {
            maxCount = manufacturerCounts[make];
            topEVManufacturer = make;
          }
        }

        const evTypeCounts = rawRecords.reduce((acc, record) => {
          if (record['Electric Vehicle Type']) {
            acc[record['Electric Vehicle Type']] = (acc[record['Electric Vehicle Type']] || 0) + 1;
          }
          return acc;
        }, {});
        const bevCount = evTypeCounts['Battery Electric Vehicle (BEV)'] || 0;
        const phevCount = evTypeCounts['Plug-in Hybrid Electric Vehicle (PHEV)'] || 0;
        const totalEVTypes = bevCount + phevCount;
        const bevShare = totalEVTypes > 0 ? ((bevCount / totalEVTypes) * 100).toFixed(0) : 0;
        const phevShare = totalEVTypes > 0 ? ((phevCount / totalEVTypes) * 100).toFixed(0) : 0;

        const averageElectricRange = getAverageElectricRange(rawRecords);

        setData({
          totalEVs,
          topEVManufacturer,
          bevShare: parseFloat(bevShare),
          phevShare: parseFloat(phevShare),
          averageElectricRange,
          evManufacturersData: getTopMakes(rawRecords),
          evTypeDistributionData: getVehicleTypeData(rawRecords).map(item => {
            let color = '#9CA3AF';
            if (item.type.includes('BEV')) color = '#6366F1';
            if (item.type.includes('PHEV')) color = '#F472B6';
            return { name: item.type, value: item.count, color };
          }).filter(item => item.value > 0),
          yearlyEVData: getYearlyTrends(rawRecords),
          topCountyData: getTopCounties(rawRecords),
        });
      } catch (err) {
        console.error("Failed to fetch/process data:", err);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading data...</div>;
  }
  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen flex bg-gray-100 font-inter">
      <Sidebar 
        activeItem={activeItem} 
        setActiveItem={setActiveItem} 
        onLogout={onLogout} 
        themeColor={themeColor}
      />
      <div className="flex-1 ml-64 p-6 bg-gray-100 min-h-screen">
        <Header 
          themeColor={themeColor} 
          setThemeColor={setThemeColor} 
          onLogout={onLogout} 
        />

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <InfoCard title="TOTAL EVS" value={data.totalEVs.toLocaleString()} icon={Car} iconBgColor="bg-blue-100" iconTextColor="text-blue-500" />
          <InfoCard title="TOP MANUFACTURER" value={data.topEVManufacturer} icon={Factory} iconBgColor="bg-yellow-100" iconTextColor="text-yellow-600" />
          <InfoCard title="BEV SHARE" value={`${data.bevShare}%`} icon={BatteryCharging} iconBgColor="bg-green-100" iconTextColor="text-green-500" />
          <InfoCard title="PHEV SHARE" value={`${data.phevShare}%`} icon={Fuel} iconBgColor="bg-red-100" iconTextColor="text-red-500" />
          <InfoCard title="AVG ELECTRIC RANGE" value={`${data.averageElectricRange} miles`} icon={Gauge} iconBgColor="bg-purple-100" iconTextColor="text-purple-600" />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Manufacturer Bar Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-4">EV Count by Manufacturer (Top 10)</h2>
            <ManufacturerBarChart data={data.evManufacturersData} />
          </div>

          {/* EV Type Distribution */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-4">EV Type Distribution</h2>
            <EVTypePieChart data={data.evTypeDistributionData} />
          </div>

          {/* Yearly Trend */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-4">EV Adoption by Model Year</h2>
            <YearlyTrendLineChart data={data.yearlyEVData} />
          </div>

          {/* Counties Bar Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Top 10 Counties by EV Count</h2>
            <CountyBarChart data={data.topCountyData} />
          </div>
        </div>
      </div>
    </div>
  );
};


const UpdatedSidebar = ({ activeItem, setActiveItem, onLogout, themeColor }) => {
  const headerTextColor = themeColor.headerText; 

  return (
    <div className="fixed inset-y-0 left-0 w-64 shadow-lg z-10" style={{ backgroundColor: themeColor.sidebarBg }}>
      {/* Corrected: Use headerBg for background, headerText for text color */}
      <div className="flex items-center justify-center h-16" style={{ backgroundColor: themeColor.headerText }}>
        <Menu size={24} className={`mr-2 ${headerTextColor}`} /> {/* Apply headerTextColor to the icon */}
        <span className={`${headerTextColor} text-xl font-semibold`}>EV Analytics</span> {/* Apply headerTextColor to the text */}
      </div>
      <nav className="mt-5">
        <a
          href="#"
          className={`flex items-center px-4 py-2 ${themeColor.text} ${activeItem === 'Overview' ? themeColor.activeBg : ''}`}
          style={{
            backgroundColor: activeItem === 'Overview' ? themeColor.activeBg : '',
            color: activeItem === 'Overview' ? themeColor.activeText : themeColor.text
          }}
          onClick={() => setActiveItem('Overview')}
        >
          <Users className="h-5 w-5 mr-3" />
          Overview
        </a>
        <a
          href="#"
          className={`flex items-center px-4 py-2 ${themeColor.text} ${activeItem === 'Settings' ? themeColor.activeBg : ''}`}
          style={{
            backgroundColor: activeItem === 'Settings' ? themeColor.activeBg : '',
            color: activeItem === 'Settings' ? themeColor.activeText : themeColor.text
          }}
          onClick={() => setActiveItem('Settings')}
        >
          <Settings className="h-5 w-5 mr-3" />
          Settings
        </a>
        <a
          href="#"
          className={`flex items-center px-4 py-2 ${themeColor.text} hover:bg-gray-700 mt-4`}
          onClick={onLogout}
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </a>
      </nav>
    </div>
  );
};

// --- App Component ---
const themeColors = {
  indigo: {
    sidebarBg: '#1f2937', 
    headerBg: '#1f2937', 
    headerText: '#4f46e5', 
    text: 'text-gray-300', 
    activeBg: '#4f46e5', 
    activeText: 'text-white' 
  },
  green: {
    sidebarBg: '#1f2937',
    headerBg: '#1f2937',
    headerText: '#10b981',
    text: 'text-gray-300',
    activeBg: '#10b981',
    activeText: 'text-white'
  },
  red: {
    sidebarBg: '#1f2937',
    headerBg: '#1f2937', 
    headerText: '#ef4444',
    text: 'text-gray-300',
    activeBg: '#ef4444',
    activeText: 'text-white'
  },
  cyan: {
    sidebarBg: '#1f2937',
    headerBg: '#1f2937',
    headerText: '#06b6d4',
    text: 'text-gray-300',
    activeBg: '#06b6d4',
    activeText: 'text-white'
  },
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [themeColor, setThemeColor] = useState(themeColors.indigo);

  useEffect(() => {
   
    const link = document.createElement('link');
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
   
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const savedTheme = localStorage.getItem('themeColor');
    
    if (currentUser) {
      setUser(currentUser);
    }
    
    if (savedTheme && themeColors[savedTheme]) {
      setThemeColor(themeColors[savedTheme]);
    }
    
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  const handleThemeChange = (colorKey) => {
    setThemeColor(themeColors[colorKey]);
    localStorage.setItem('themeColor', colorKey);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/login" 
            element={
              user ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/signup" 
            element={
              user ? <Navigate to="/dashboard" replace /> : <Signup onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard 
                  onLogout={handleLogout} 
                  themeColor={themeColor} 
                  setThemeColor={handleThemeChange} 
                />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/" 
            element={
              user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
