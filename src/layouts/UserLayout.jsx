import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '../context/ThemeContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { logout } from '../store/authSlice.js';
import { useAuth, SignInButton, SignUpButton, UserButton } from '@clerk/clerk-react';
import { updateQuantity, selectSubtotal, selectCartTotal, clearCart } from '../store/cartSlice.js';
import { ShoppingBag, Sun, Moon, LogOut, User as UserIcon, Menu, X, Plus, Minus, Compass, Globe, ChevronDown, UtensilsCrossed, Bike, ShieldCheck } from 'lucide-react';
import AIChatbot from '../components/common/AIChatbot.jsx';
import PredictiveAI from '../components/user/PredictiveAI.jsx';

const UserLayout = () => {
  const { theme, toggleTheme } = useTheme();
  const { settings } = useSettings();
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { items: cartItems, coupon } = useSelector(state => state.cart);
  
  const subtotal = useSelector(selectSubtotal);
  const grandTotal = useSelector(selectCartTotal);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { signOut, isSignedIn, isLoaded } = useAuth();

  React.useEffect(() => {
    // Sync Clerk sign-out with Redux
    if (isLoaded && !isSignedIn && isAuthenticated) {
      dispatch(logout());
      dispatch(clearCart());
    }
  }, [isLoaded, isSignedIn, isAuthenticated, dispatch]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [locationName, setLocationName] = useState(localStorage.getItem('userLocation') || 'Connaught Place');
  const [isLocating, setIsLocating] = useState(false);
  
  // Footer states
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({ code: 'IN', name: 'India', flagUrl: 'https://flagcdn.com/w40/in.png' });
  const [selectedLang, setSelectedLang] = useState('English');

  const handleLanguageChange = (langObj) => {
    setSelectedLang(langObj.name);
    setIsLangModalOpen(false);
    
    // Trigger Google Translate
    const select = document.querySelector('.goog-te-combo');
    if (select) {
      select.value = langObj.code;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      console.warn("Google Translate script not fully loaded yet.");
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setIsLocating(true);
    setLocationName('Locating...');
    
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        
        // Try to find the most relevant local area name
        const area = data.address.neighbourhood || data.address.suburb || data.address.city || data.address.town || data.address.county || 'Current Location';
        setLocationName(area);
        localStorage.setItem('userLocation', area);
      } catch (err) {
        console.error("Failed to fetch location", err);
        setLocationName('Failed to locate');
      } finally {
        setIsLocating(false);
      }
    }, () => {
      alert("Please allow location access to use this feature");
      setLocationName('Connaught Place');
      setIsLocating(false);
    });
  };

  const handleLogout = () => {
    signOut().catch(() => {}).finally(() => {
      dispatch(logout());
      dispatch(clearCart());
      localStorage.removeItem('userLocation');
      window.location.href = '/';
    });
  };

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (window.location.pathname !== '/') {
      navigate(`/?search=${encodeURIComponent(val)}`);
    }
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => { navigate('/'); }}
            className="flex items-center gap-3 cursor-pointer group min-w-max select-none"
          >
            <img 
              src="/logo.png" 
              alt="Huma Kingdom" 
              className="w-10 h-10 rounded-full object-cover shadow-md shadow-amber-500/20 border border-amber-500/50 group-hover:scale-105 transition-transform duration-300 shrink-0" 
              onError={(e) => { e.target.onerror = null; e.target.src = "/logo.jpg"; }}
            />
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tight text-slate-900 dark:text-white flex items-center leading-none">
                <span>Huma</span><span className="text-amber-500 ml-1">Kingdom</span>
              </span>
              <span className="text-[9px] font-extrabold tracking-widest text-slate-400 uppercase leading-none mt-1">
                Food Delivery
              </span>
            </div>
          </div>

          {/* Zomato-style Search Bar (Middle) */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8 items-center bg-white dark:bg-slate-800 rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.08)] border border-slate-100 dark:border-slate-700 h-12 overflow-hidden transition-shadow hover:shadow-[0_2px_16px_rgba(0,0,0,0.12)]">
            {/* Location Picker (Left part of search bar) */}
            <div 
              onClick={handleGetLocation}
              className={`flex items-center gap-2 px-4 h-full border-r border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 min-w-max cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${isLocating ? 'animate-pulse' : ''}`}
            >
              <Compass className={`w-5 h-5 text-rose-400 ${isLocating ? 'animate-spin' : ''}`} />
              <span className="text-sm font-medium truncate max-w-[120px]">{locationName}</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
            
            {/* Actual Search Input */}
            <div className="flex-1 flex items-center h-full px-4 bg-white dark:bg-slate-800">
              <svg className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input 
                id="search-restaurant-input"
                type="text" 
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search for restaurant, cuisine or a dish" 
                className="w-full h-full bg-transparent outline-none text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400"
              />
              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => setSearchQuery('')} 
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Right Nav actions */}
          <div className="hidden md:flex items-center gap-6 min-w-max">
            
            {/* Theme Toggle Button */}
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
            
            {/* Cart Trigger */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center text-[10px] font-bold shadow-sm">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Auth actions */}
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link 
                  to={user?.role === 'admin' ? '/admin' : user?.role === 'delivery' ? '/delivery' : user?.role === 'partner' ? '/partner' : '/profile'} 
                  className="flex items-center gap-2 text-sm md:text-base font-medium hover:text-brand-500 transition-colors"
                >
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`} className="w-8 h-8 rounded-full bg-slate-200" alt="Avatar" />
                  <span className="hidden lg:block">{user?.name}</span>
                </Link>
                <UserButton afterSignOutUrl="/" />
              </div>
            ) : (
              <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
                <Link to="/login?role=partner" className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 transition-colors">
                  <UtensilsCrossed className="w-3.5 h-3.5" /> Partner Portal
                </Link>
                <Link to="/login?role=delivery" className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/50 hover:bg-cyan-100 dark:hover:bg-cyan-900/50 px-3 py-1.5 rounded-full border border-cyan-200 dark:border-cyan-800 transition-colors">
                  <Bike className="w-3.5 h-3.5" /> Delivery Rider
                </Link>
                <Link to="/login" className="text-base font-semibold hover:text-brand-500 transition-colors">Log in</Link>
                <Link to="/signup" className="text-base font-bold bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-xl transition-all shadow-md shadow-brand-500/20">Sign up</Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <button onClick={toggleTheme} className="p-2 rounded-full">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full text-slate-600 dark:text-slate-300"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center text-[9px] font-bold">
                  {totalCartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-full">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel (Static in flow to push content down) */}
        {isMobileMenuOpen && (
          <nav className="md:hidden w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-lg flex flex-col p-4 gap-3">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 py-2 border-b border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                  <UserIcon className="w-5 h-5" />
                  <span>{user?.name}</span>
                </div>
                <Link to={user?.role === 'admin' ? '/admin' : user?.role === 'delivery' ? '/delivery' : user?.role === 'partner' ? '/partner' : '/profile'} onClick={() => setIsMobileMenuOpen(false)} className="py-2 hover:text-brand-500 font-medium">Dashboard/Profile</Link>
                <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 py-2 text-rose-500 font-medium text-left">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <Link to="/login?role=partner" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold text-xs border border-emerald-200 dark:border-emerald-800">
                    <UtensilsCrossed className="w-4 h-4" /> Partner Suite
                  </Link>
                  <Link to="/login?role=delivery" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 font-bold text-xs border border-cyan-200 dark:border-cyan-800">
                    <Bike className="w-4 h-4" /> Delivery Rider
                  </Link>
                </div>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="py-2 font-medium hover:text-brand-500">Sign In</Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="py-2 px-4 rounded-lg bg-brand-500 text-white text-center font-medium hover:bg-brand-600">Sign Up</Link>
              </>
            )}
          </nav>
        )}

        {/* Mobile Search Bar in Header when on mobile */}
        <div className="md:hidden px-4 pb-3 pt-1 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2">
            <svg className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search restaurants, dishes..." 
              className="w-full bg-transparent outline-none text-xs text-slate-700 dark:text-slate-200 placeholder-slate-400"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-0.5 text-slate-400">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-grow">
        <Outlet context={{ isMobileMenuOpen, searchQuery, setSearchQuery }} />
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Row: Brand & Country/Lang Dropdowns */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div 
              onClick={() => { navigate('/'); }}
              className="flex items-center gap-3.5 cursor-pointer group select-none"
            >
              <img 
                src="/logo.png" 
                alt="Huma Kingdom" 
                className="w-12 h-12 rounded-full object-cover shadow-lg border border-amber-500/50 shrink-0 group-hover:scale-105 transition-transform duration-300" 
                onError={(e) => { e.target.onerror = null; e.target.src = "/logo.jpg"; }}
              />
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
                  <span>Huma</span><span className="text-amber-500 ml-1.5">Kingdom</span>
                </span>
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">
                  Food Delivery • Fast. Fresh. Royal.
                </span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button onClick={() => setIsCountryModalOpen(true)} className="flex items-center gap-2 px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 transition-colors bg-white dark:bg-slate-900">
                <img src={selectedCountry.flagUrl} alt={selectedCountry.name} className="w-5 h-auto rounded-[2px]" />
                {selectedCountry.name} <ChevronDown className="w-4 h-4 ml-1 text-slate-400" />
              </button>
              <button onClick={() => setIsLangModalOpen(true)} className="flex items-center gap-2 px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 transition-colors bg-white dark:bg-slate-900">
                <Globe className="w-4 h-4" /> {selectedLang} <ChevronDown className="w-4 h-4 ml-1 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-1">
              <h4 className="text-sm font-black tracking-widest uppercase mb-4 text-slate-900 dark:text-white">Discover</h4>
              <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Featured</Link></li>
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Top Rated</Link></li>
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Exclusive Offers</Link></li>
              </ul>
            </div>
            
            <div className="lg:col-span-1">
              <h4 className="text-sm font-black tracking-widest uppercase mb-4 text-slate-900 dark:text-white">Portals</h4>
              <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                <li><Link to="/login?role=partner" className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline transition-colors flex items-center gap-1.5"><UtensilsCrossed className="w-3.5 h-3.5" /> Partner Portal</Link></li>
                <li><Link to="/login?role=delivery" className="text-cyan-600 dark:text-cyan-400 font-bold hover:underline transition-colors flex items-center gap-1.5"><Bike className="w-3.5 h-3.5" /> Delivery Partner</Link></li>
                <li><Link to="/login?role=admin" className="text-amber-600 dark:text-amber-400 font-bold hover:underline transition-colors flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Super Admin</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-1">
              <h4 className="text-sm font-black tracking-widest uppercase mb-4 text-slate-900 dark:text-white">Support</h4>
              <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                <li><Link to="/support" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact & Support</Link></li>
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Refund Policy</Link></li>
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</Link></li>
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-2 md:col-start-3 lg:col-start-4">
              <h4 className="text-sm font-black tracking-widest uppercase mb-4 text-slate-900 dark:text-white">Social Links</h4>
              <div className="flex gap-3 mb-6">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-900 text-white dark:bg-slate-700 flex items-center justify-center hover:bg-brand-500 transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-900 text-white dark:bg-slate-700 flex items-center justify-center hover:bg-brand-500 transition-colors"><i className="fab fa-facebook"></i></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-slate-900 text-white dark:bg-slate-700 flex items-center justify-center hover:bg-brand-500 transition-colors"><i className="fab fa-twitter"></i></a>
              </div>
              
              {/* App Stores */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#" className="inline-block hover:opacity-80 transition-opacity">
                  <img src="https://b.zmtcdn.com/data/webuikit/9f0c85a5e33adb783fa0aef667075f9e1556003622.png" alt="Get it on Google Play" className="h-10 object-contain" />
                </a>
                <a href="#" className="inline-block hover:opacity-80 transition-opacity">
                  <img src="https://b.zmtcdn.com/data/webuikit/23e930757c3df49840c482a8638bf5c31556001144.png" alt="Download on the App Store" className="h-10 object-contain" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-5xl">
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners. 2010-{new Date().getFullYear()} © Zipzo™ Ltd. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Cart Drawer Sliding Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Overlay */}
            <div 
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
            ></div>

            {/* Slide-over panel */}
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md transform transition-transform duration-300">
                <div className="flex h-full flex-col bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-100 dark:border-slate-800">
                  
                  {/* Header */}
                  <div className="px-6 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your Cart</h3>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Body Scrollable items list */}
                  <div className="flex-1 overflow-y-auto px-6 py-4">
                    {cartItems.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-4">
                        <ShoppingBag className="w-16 h-16 text-slate-300 dark:text-slate-700 stroke-1" />
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-white mb-1">Your cart is empty</h4>
                          <p className="text-xs">Add delicious dishes from your favorite spots to get started!</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
                          Ordering from: {cartItems[0]?.resName}
                        </p>
                        
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                          {cartItems.map((item) => (
                            <div key={item.id} className="py-4 flex gap-4 items-center justify-between">
                              <div className="flex gap-3 items-center">
                                <img onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"; }}  src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                                <div>
                                  <h4 className="text-sm font-semibold leading-snug">
                                    <span className="mr-1">{item.isVeg ? '🟢' : '🔴'}</span>
                                    {item.name}
                                  </h4>
                                  <p className="text-xs text-slate-400 mt-0.5">₹{item.price} each</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-full px-2 py-1 gap-3 bg-slate-50 dark:bg-slate-800 text-xs">
                                  <button onClick={() => dispatch(updateQuantity({ itemId: item.id, amount: -1 }))} className="hover:text-brand-500 p-0.5"><Minus className="w-3.5 h-3.5" /></button>
                                  <span className="font-bold min-w-4 text-center">{item.quantity}</span>
                                  <button onClick={() => dispatch(updateQuantity({ itemId: item.id, amount: 1 }))} className="hover:text-brand-500 p-0.5"><Plus className="w-3.5 h-3.5" /></button>
                                </div>
                                <span className="text-sm font-bold text-slate-800 dark:text-white min-w-[50px] text-right">₹{item.price * item.quantity}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Calculations & Checkout footer */}
                  {cartItems.length > 0 && (
                    <div className="border-t border-slate-100 dark:border-slate-800 px-6 py-6 bg-slate-50 dark:bg-slate-900/50">
                      <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex justify-between">
                          <span>Items Subtotal</span>
                          <span className="font-semibold text-slate-800 dark:text-white">₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Delivery Fee</span>
                          <span className="font-semibold text-slate-800 dark:text-white">{subtotal >= 500 ? 'FREE' : '₹40'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>GST & Restaurant Charges</span>
                          <span className="font-semibold text-slate-800 dark:text-white">₹{Math.round(subtotal * 0.05)}</span>
                        </div>
                        {coupon && (
                          <div className="flex justify-between text-emerald-500 font-semibold">
                            <span>Coupon "{coupon.code}"</span>
                            <span>-₹{coupon.discountAmount}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-base font-bold text-slate-950 dark:text-white border-t border-slate-200 dark:border-slate-800 pt-3 mt-2">
                          <span>To Pay</span>
                          <span>₹{grandTotal}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setIsCartOpen(false);
                          if (!isAuthenticated) {
                            navigate('/login?redirect=/checkout');
                          } else {
                            navigate('/checkout');
                          }
                        }}
                        className="w-full mt-6 py-3.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-bold text-center shadow-lg hover:shadow-brand-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                      >
                        {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
      {/* Predictive & Bot components */}
      <PredictiveAI />
      <AIChatbot />

      {/* Country Modal */}
      {isCountryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Select Country</h3>
              <button onClick={() => setIsCountryModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto">
              {[
                { code: 'IN', name: 'India', flagUrl: 'https://flagcdn.com/w40/in.png' },
                { code: 'US', name: 'USA', flagUrl: 'https://flagcdn.com/w40/us.png' },
                { code: 'AE', name: 'UAE', flagUrl: 'https://flagcdn.com/w40/ae.png' },
                { code: 'GB', name: 'UK', flagUrl: 'https://flagcdn.com/w40/gb.png' },
                { code: 'AU', name: 'Australia', flagUrl: 'https://flagcdn.com/w40/au.png' },
                { code: 'CA', name: 'Canada', flagUrl: 'https://flagcdn.com/w40/ca.png' },
              ].map(country => (
                <button 
                  key={country.code}
                  onClick={() => { setSelectedCountry(country); setIsCountryModalOpen(false); }}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${selectedCountry.code === country.code ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10' : 'border-slate-200 dark:border-slate-800 hover:border-brand-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                >
                  <img src={country.flagUrl} alt={country.name} className="w-6 h-auto shadow-sm rounded-[2px]" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{country.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Language Modal */}
      {isLangModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Select Language</h3>
              <button onClick={() => setIsLangModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto">
              {[
                { code: 'en', name: 'English' },
                { code: 'hi', name: 'Hindi' },
                { code: 'es', name: 'Spanish' },
                { code: 'fr', name: 'French' },
                { code: 'ar', name: 'Arabic' },
                { code: 'de', name: 'German' }
              ].map(lang => (
                <button 
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang)}
                  className={`flex items-center p-4 rounded-xl border text-left transition-all ${selectedLang === lang.name ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-500' : 'border-slate-200 dark:border-slate-800 hover:border-brand-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-800 dark:text-slate-200'} font-semibold`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default UserLayout;
