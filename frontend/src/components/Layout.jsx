import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, ShieldCheck, ClipboardList, Settings, 
  LogOut, Bell, Search, Menu, X, Landmark, Users2, Briefcase, 
  MapPin, Globe, FileStack, Image as ImageIcon, FileText, 
  Type, Grid, Newspaper, BarChart3, Fingerprint, Activity, 
  AlertTriangle, HeartPulse, Send, Zap, Database, Share2, 
  CreditCard, Wallet, Receipt, Package, Gauge, SearchCode, 
  Palette, Sparkles, Workflow, Flag
} from 'lucide-react';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, group: 'Core' },
    { name: 'User Management', path: '/users', icon: Users, group: 'Core' },
    { name: 'Roles & Permissions', path: '/roles', icon: ShieldCheck, group: 'Core' },
    { name: 'Audit Logs', path: '/audit-logs', icon: ClipboardList, group: 'Core' },
    { name: 'Site Settings', path: '/cms', icon: Settings, group: 'CMS' },
    { name: 'Page Builder', path: '/cms/page-builder', icon: Grid, group: 'CMS' },
    { name: 'Blog Manager', path: '/cms/blog', icon: Newspaper, group: 'CMS' },
    { name: 'Company Setup', path: '/company-setup', icon: Landmark, group: 'Org' },
    { name: 'Engineers', path: '/engineers', icon: SearchCode, group: 'Services' },
    // Add more as needed for all 40 modules
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight text-blue-400">BUILDNOVA</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-slate-800 rounded">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
          {['Core', 'CMS', 'Org', 'Services'].map(group => (
            <div key={group} className="mb-6">
              {isSidebarOpen && <h3 className="px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{group}</h3>}
              {menuItems.filter(item => item.group === group).map(item => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-6 py-3 text-sm transition-colors ${
                    location.pathname === item.path ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon size={20} />
                  {isSidebarOpen && <span className="ml-4">{item.name}</span>}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors">
            <LogOut size={20} />
            {isSidebarOpen && <span className="ml-4">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-bottom border-gray-200 flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-96">
            <Search size={18} className="text-gray-400" />
            <input type="text" placeholder="Search modules, users, or logs..." className="bg-transparent border-none focus:outline-none ml-2 text-sm w-full" />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l pl-6">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">Super Administrator</p>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
           {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
