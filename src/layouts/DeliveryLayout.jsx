import { useEffect, useState } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice.js';
import { useAuth } from '@clerk/clerk-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { 
  LayoutDashboard, 
  MapPin, 
  Wallet, 
  History, 
  Settings, 
  LogOut, 
  Bell, 
  Menu, 
  X,
  Navigation,
  CarFront
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DeliveryLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 1024);
  const [isOnline, setIsOnline] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { signOut } = useAuth();
  const { settings } = useSettings();
  const { user } = useSelector(state => state.auth);

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'R';

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      setSidebarOpen(desktop);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    signOut().catch(() => {}).finally(() => {
      dispatch(logout());
      window.location.href = '/';
    });
  };

  const navItems = [
    { name: 'Dashboard', path: '/delivery/dashboard', icon: LayoutDashboard },
    { name: 'Active Deliveries', path: '/delivery/active', icon: MapPin },
    { name: 'Earnings', path: '/delivery/earnings', icon: Wallet },
    { name: 'History', path: '/delivery/history', icon: History },
    { name: 'Settings', path: '/delivery/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && !isDesktop && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px] z-40 lg:hidden"
            onClick={closeSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ 
          width: isDesktop ? 260 : isSidebarOpen ? 260 : 0,
          x: isDesktop ? 0 : isSidebarOpen ? 0 : -280,
          opacity: isDesktop || isSidebarOpen ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className={`fixed lg:static z-50 h-full bg-slate-950 border-r border-slate-800 flex flex-col overflow-hidden ${!isDesktop && !isSidebarOpen ? 'pointer-events-none' : ''}`}
      >
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group cursor-pointer" title="Go to Home">
            <img 
              src="/logo.png" 
              alt="Huma Kingdom Logo" 
              className="w-9 h-9 rounded-full object-cover shadow-md shadow-amber-500/10 border border-amber-500/40 group-hover:scale-105 transition-transform duration-300 shrink-0" 
              onError={(e) => { e.target.onerror = null; e.target.src = "/logo.jpg"; }}
            />
            <div className="flex flex-col">
              <span className="text-xl font-black text-white tracking-tight leading-none">
                <span>HUMA</span> <span className="text-amber-500">KINGDOM</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Delivery Rider</span>
            </div>
          </Link>
          <button onClick={closeSidebar} className="lg:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => !isDesktop && closeSidebar()}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-orange-500/10 text-orange-500 font-medium' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`
              }
            >
              <item.icon size={20} className="group-hover:scale-110 transition-transform" />
              <span className="whitespace-nowrap">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={toggleSidebar}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <Menu size={20} />
            </button>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 px-4 py-2 rounded-full">
              <Navigation size={14} className="text-orange-500" />
              <span>Current Zone: <strong className="text-slate-200 font-medium">Downtown</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            {/* Online Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 bg-slate-800/50 p-2 pr-3 sm:pr-4 rounded-full border border-slate-700">
              <div 
                onClick={() => setIsOnline(!isOnline)}
                className={`relative w-11 h-6 sm:w-12 sm:h-6 rounded-full cursor-pointer transition-colors duration-300 ${isOnline ? 'bg-orange-500' : 'bg-slate-600'}`}
              >
                <div 
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${isOnline ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0'}`} 
                />
              </div>
              <span className={`text-xs sm:text-sm font-semibold tracking-wide ${isOnline ? 'text-orange-400' : 'text-slate-400'}`}>
                {isOnline ? 'ONLINE' : 'OFFLINE'}
              </span>
            </div>

            <button className="relative p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-900"></span>
            </button>
            
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-orange-600 to-amber-400 border-2 border-slate-800 flex items-center justify-center shadow-lg cursor-pointer">
              <span className="text-sm font-bold text-white">{userInitial}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-900 custom-scrollbar p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DeliveryLayout;
