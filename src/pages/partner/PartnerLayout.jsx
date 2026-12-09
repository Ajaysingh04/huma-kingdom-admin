import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, UtensilsCrossed, Store, 
  LineChart, Bell, LogOut, Menu as MenuIcon, X, Wallet, Tag,
  Star, Bike, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import { useAuth } from '@clerk/clerk-react';

const NAV_ITEMS = [
  { path: '/partner/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/partner/orders', label: 'Orders', icon: ShoppingBag },
  { path: '/partner/menu', label: 'Menu Items', icon: UtensilsCrossed },
  { path: '/partner/profile', label: 'Restaurant Profile', icon: Store },
  { path: '/partner/promos', label: 'Promos & Offers', icon: Tag },
  { path: '/partner/analytics', label: 'Analytics', icon: LineChart },
  { path: '/partner/reviews', label: 'Reviews & Ratings', icon: Star },
  { path: '/partner/deliveries', label: 'Delivery Management', icon: Bike },
  { path: '/partner/notifications', label: 'Notifications Center', icon: Bell },
  { path: '/partner/staff', label: 'Staff Management', icon: Users },
];

const PartnerLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useSelector(state => state.auth);
  const { signOut } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    signOut().catch(() => {}).finally(() => {
      dispatch(logout());
      window.location.href = '/';
    });
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ x: sidebarOpen ? 0 : (window.innerWidth < 1024 ? -280 : 0) }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed lg:static top-0 left-0 h-full w-[280px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 flex flex-col shadow-2xl lg:shadow-none"
      >
        {/* Brand */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-3 group cursor-pointer" title="Go to Home">
            <img 
              src="/logo.jpg" 
              alt="Appsica Logo" 
              className="w-9 h-9 rounded-2xl object-cover shadow-md shadow-brand-500/10 border border-slate-200/60 dark:border-slate-700 group-hover:scale-105 transition-transform duration-300 shrink-0" 
              onError={(e) => { e.target.onerror = null; e.target.src = "/logo.png"; }}
            />
            <div className="flex flex-col">
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
                <span className="text-brand-500">APPSICA</span>
              </span>
              <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mt-1">Restaurant Partner</span>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5 no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  isActive 
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25 font-bold' 
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 font-semibold'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-500'}`} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* User Card */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-brand-500 uppercase">
              {user?.name?.charAt(0) || 'P'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20 rounded-xl transition-colors font-bold text-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full min-w-0 relative">
        
        {/* Top Header */}
        <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black text-slate-900 dark:text-white capitalize">
                {location.pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
              </h1>
              <p className="text-xs text-slate-500 font-medium">Manage your restaurant operations.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/partner/notifications')}
              className="relative p-2.5 text-slate-500 hover:text-brand-500 bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex flex-col relative">
          <Outlet />
        </div>
        
      </main>
    </div>
  );
};

export default PartnerLayout;
