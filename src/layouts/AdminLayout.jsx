import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '../context/ThemeContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { logout } from '../store/authSlice.js';
import { useAuth } from '@clerk/clerk-react';
import { LayoutDashboard, Utensils, Store, Ticket, Star, Users, User, LogOut, Sun, Moon, Settings as SettingsIcon, Menu, X, Package, ShieldCheck, Database, ExternalLink } from 'lucide-react';

const AdminLayout = () => {
  const { theme, toggleTheme } = useTheme();
  const { settings } = useSettings();
  const { user } = useSelector(state => state.auth);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { signOut } = useAuth();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    signOut().catch(() => {}).finally(() => {
      dispatch(logout());
      window.location.href = '/login?role=admin';
    });
  };

  const menuItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Orders Kanban', path: '/admin/orders', icon: Package },
    { name: 'Dishes & Foods', path: '/admin/foods', icon: Utensils },
    { name: 'Restaurants', path: '/admin/restaurants', icon: Store },
    { name: 'Coupons & Promos', path: '/admin/coupons', icon: Ticket },
    { name: 'Customer Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Users Directory', path: '/admin/users', icon: Users },
    { name: 'Admin Profile', path: '/admin/profile', icon: User },
    { name: 'System Settings', path: '/admin/settings', icon: SettingsIcon },
  ];

  return (
    <div className="h-screen w-full flex overflow-hidden bg-slate-50/70 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 h-screen bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-30">
        
        {/* Brand Header with Huma Kingdom Logo */}
        <Link to="/" className="h-20 flex items-center gap-3 px-6 border-b border-slate-100 dark:border-slate-800 group cursor-pointer shrink-0" title="Go to Home">
          <img 
            src="/logo.png" 
            alt="Huma Kingdom Logo" 
            className="w-10 h-10 rounded-full object-cover shadow-md shadow-amber-500/10 border border-amber-500/40 group-hover:scale-105 transition-transform duration-300 shrink-0" 
            onError={(e) => { e.target.onerror = null; e.target.src = "/logo.jpg"; }}
          />
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tight text-slate-900 dark:text-white flex items-center leading-none">
              <span className="text-slate-900 dark:text-white">Huma</span><span className="text-amber-500 ml-1">Kingdom</span>
            </span>
            <span className="text-[10px] font-extrabold text-amber-500 tracking-wider uppercase mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Super Admin
            </span>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all ${
                  active 
                    ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/25' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Card & Logout */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 px-3.5 py-3 mb-2 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold text-xs shrink-0 border border-amber-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {user?.name || 'Appsica Admin'}
              </span>
              <span className="text-[10px] text-slate-500 truncate">{user?.email || 'admin@appsica.com'}</span>
            </div>
          </div>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-slate-500 hover:text-rose-500 font-bold text-xs rounded-xl transition-all border border-slate-200 dark:border-slate-700 hover:border-rose-200 dark:hover:border-rose-900 hover:bg-rose-50 dark:hover:bg-rose-900/20"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Core Area Wrapper */}
      <div className="flex-1 flex flex-col h-screen min-w-0 overflow-hidden">
        
        {/* Top Header - Fixed & Pinned */}
        <header className="h-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-6 sm:px-8 flex items-center justify-between shrink-0 z-20 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 rounded-xl md:hidden hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <img 
                src="/logo.jpg" 
                alt="Appsica Logo" 
                className="w-8 h-8 rounded-xl object-cover shadow-sm md:hidden shrink-0 border border-slate-200 dark:border-slate-700" 
              />
              <div>
                <h2 className="text-sm font-black tracking-tight md:text-base text-slate-900 dark:text-white">
                  Appsica Super Admin Dashboard
                </h2>
                <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                  Live Operations & Fleet Management
                </p>
              </div>
            </div>
          </div>

          {/* Right Header Status & Controls */}
          <div className="flex items-center gap-3">
            
            {/* Visit Store Front Button */}
            <Link 
              to="/" 
              target="_blank" 
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-300 hover:text-brand-500 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all"
            >
              <span>Visit App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme} 
              className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/60 dark:border-slate-700/60"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </header>

        {/* Content Outlet View - Dedicated Scroll Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true">
          <div onClick={() => setIsSidebarOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
          <div className="relative w-64 max-w-xs bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
            
            <div className="h-20 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <img src="/logo.jpg" alt="Logo" className="w-9 h-9 rounded-xl object-cover shadow-sm border border-slate-200 dark:border-slate-700" />
                <div className="flex flex-col">
                  <span className="font-black text-lg tracking-tight text-slate-900 dark:text-white">APPSICA</span>
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">Super Admin</span>
                </div>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all ${
                      active 
                        ? 'bg-brand-500 text-white shadow-md' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-rose-500 font-bold text-xs rounded-xl hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-rose-200 dark:border-rose-900/40"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminLayout;
