import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Sparkles, Bike, Sun, Moon, ShieldCheck, UtensilsCrossed, Lock, Mail, ArrowRight, Zap, Loader2, AlertCircle, Activity, Database, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SignIn } from '@clerk/clerk-react';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useSettings } from '../../context/SettingsContext.jsx';
import { setCredentials } from '../../store/authSlice.js';
import API from '../../services/api.js';

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchParams = new URLSearchParams(location.search);
  const redirectParam = searchParams.get('redirect');
  const roleParam = searchParams.get('role');
  const errorParam = searchParams.get('error');

  const [role, setRole] = useState(() => {
    if (roleParam && ['customer', 'delivery', 'partner', 'admin'].includes(roleParam)) return roleParam;
    return 'customer';
  });

  const [authMode, setAuthMode] = useState('direct'); // 'direct' or 'clerk'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { theme, toggleTheme } = useTheme();
  const { settings } = useSettings();

  useEffect(() => {
    if (roleParam && ['customer', 'delivery', 'partner', 'admin'].includes(roleParam)) {
      setRole(roleParam);
      if (roleParam === 'admin') {
        setEmail('admin@appsica.com');
        setPassword('password123');
      } else if (roleParam === 'partner') {
        setEmail('partner@appsica.com');
        setPassword('password123');
      } else if (roleParam === 'delivery') {
        setEmail('delivery@appsica.com');
        setPassword('password123');
      }
    }
  }, [roleParam]);

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    localStorage.setItem('auth_role', newRole);
    setErrorMessage('');
    if (newRole === 'admin') {
      setEmail('admin@appsica.com');
      setPassword('password123');
    } else if (newRole === 'partner') {
      setEmail('partner@appsica.com');
      setPassword('password123');
    } else if (newRole === 'delivery') {
      setEmail('delivery@appsica.com');
      setPassword('password123');
    } else {
      setEmail('');
      setPassword('');
    }
  };

  const handleDirectLogin = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const loginPayload = {
        email: email.trim().toLowerCase(),
        password,
        portal: role === 'admin' ? 'admin' : (role === 'partner' ? 'partner' : (role === 'delivery' ? 'delivery' : 'customer'))
      };

      const res = await API.post('/auth/login', loginPayload);

      if (res.data?.success && res.data?.token) {
        const loggedUser = res.data.user;
        dispatch(setCredentials({ user: loggedUser, token: res.data.token }));

        const targetDestination = redirectParam || (
          loggedUser.role === 'admin' ? '/admin' :
          loggedUser.role === 'partner' ? '/partner' :
          loggedUser.role === 'delivery' ? '/delivery' : '/'
        );

        navigate(targetDestination, { replace: true });
      } else {
        setErrorMessage(res.data?.errorMessage || 'Login failed. Please verify your credentials.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage(err.response?.data?.errorMessage || err.response?.data?.message || err.message || 'Unable to connect to database.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (presetRole) => {
    let presetEmail = 'admin@appsica.com';
    let presetPass = 'password123';

    if (presetRole === 'partner') presetEmail = 'partner@appsica.com';
    else if (presetRole === 'delivery') presetEmail = 'delivery@appsica.com';
    else if (presetRole === 'customer') presetEmail = 'user@appsica.com';

    setRole(presetRole);
    setEmail(presetEmail);
    setPassword(presetPass);
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await API.post('/auth/login', {
        email: presetEmail,
        password: presetPass,
        portal: presetRole
      });

      if (res.data?.success && res.data?.token) {
        dispatch(setCredentials({ user: res.data.user, token: res.data.token }));
        const target = redirectParam || (
          presetRole === 'admin' ? '/admin' :
          presetRole === 'partner' ? '/partner' :
          presetRole === 'delivery' ? '/delivery' : '/'
        );
        navigate(target, { replace: true });
      } else {
        setErrorMessage(res.data?.errorMessage || 'Quick login failed.');
      }
    } catch (err) {
      console.error('Quick login error:', err);
      setErrorMessage(err.response?.data?.errorMessage || err.message || 'Quick login error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans relative selection:bg-brand-500 selection:text-white">
      
      {/* Theme Toggle Button */}
      <button 
        onClick={toggleTheme}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 sm:p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-lg text-slate-600 dark:text-slate-300 hover:text-brand-500 hover:scale-110 transition-all border border-slate-200 dark:border-slate-700"
        title="Toggle Dark / Light Theme"
      >
        {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
      </button>
      
      {/* Left Panel: Luxury Dark Hero Banner */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-950 overflow-hidden flex-col justify-between p-12 lg:p-16 min-h-screen border-r border-slate-800/60">
        
        {/* Subtle Luxury Ambient Background (No clashing images) */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 z-0" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Top Left Clean Status Chip */}
        <div className="relative z-20 flex items-center justify-between">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-500/40 transition-all backdrop-blur-md group"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/50" />
            <span className="text-xs font-black tracking-widest text-slate-200 uppercase group-hover:text-white transition-colors">
              Appsica System
            </span>
          </Link>
        </div>

        {/* Middle Value Proposition */}
        <div className="relative z-20 my-auto max-w-lg">
          <AnimatePresence mode="wait">
            {role === 'admin' ? (
              <motion.div
                key="admin-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                  <ShieldCheck className="w-4 h-4 text-amber-400" /> Super Admin Control Center
                </span>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
                  Super Admin Portal, <br />
                  <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
                    Total Platform Control.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed font-medium">
                  Supervise global platform operations, active restaurants catalog, incoming orders, and user permissions with low-latency cloud sync.
                </p>
              </motion.div>
            ) : role === 'partner' ? (
              <motion.div
                key="partner-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                  <UtensilsCrossed className="w-4 h-4 text-emerald-400" /> Restaurant Partner Portal
                </span>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
                  Grow your business, <br />
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                    delight every food lover.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed font-medium">
                  Manage live kitchen orders, menu dishes, promotions, customer reviews, and payout analytics.
                </p>
              </motion.div>
            ) : role === 'delivery' ? (
              <motion.div
                key="delivery-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                  <Bike className="w-4 h-4 text-cyan-400" /> Delivery Fleet Portal
                </span>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
                  Earn on your schedule, <br />
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    deliver with pride.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed font-medium">
                  Log in to access your delivery dashboard, accept incoming deliveries, and track daily earnings.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="customer-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-500/15 text-brand-300 border border-brand-500/30 backdrop-blur-md">
                  <Sparkles className="w-4 h-4 text-brand-400" /> Premium Food Delivery
                </span>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
                  Satisfy your cravings, <br />
                  <span className="bg-gradient-to-r from-brand-400 to-rose-300 bg-clip-text text-transparent">
                    delivered in minutes.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed font-medium">
                  Log in to order gourmet meals, track live orders, collect reward coins, and enjoy fast doorstep delivery.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Statistics Cards */}
        <div className="relative z-20 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-md">
            <div className="text-lg lg:text-xl font-extrabold text-white flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Live
            </div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Database Connected</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-md">
            <div className="text-lg lg:text-xl font-extrabold text-white">147+</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Active Dishes</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-md">
            <div className="text-lg lg:text-xl font-extrabold text-white">37</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Restaurants</div>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 py-8 sm:p-6 lg:p-12 bg-slate-50 dark:bg-slate-950 min-h-screen lg:min-h-0 lg:h-full lg:overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto space-y-4"
        >
          {/* Form Container */}
          <div className="relative group">
            {/* Glowing blur background */}
            <div className={`absolute -inset-1 rounded-[2.5rem] blur-xl opacity-60 group-hover:opacity-85 transition duration-700 ${
              role === 'admin' ? 'bg-gradient-to-r from-amber-500/25 via-orange-500/25 to-amber-500/25' :
              role === 'partner' ? 'bg-gradient-to-r from-emerald-500/25 via-teal-500/25 to-emerald-500/25' :
              role === 'delivery' ? 'bg-gradient-to-r from-cyan-500/25 via-blue-500/25 to-cyan-500/25' :
              'bg-gradient-to-r from-brand-500/25 via-rose-500/25 to-brand-500/25'
            }`}></div>
            
            <div className="relative bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-white/80 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl shadow-slate-200/50 dark:shadow-black/60 w-full overflow-hidden">
              
              {/* Clean Header */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-3 shadow-inner ${
                  role === 'admin' ? 'bg-amber-500/15 text-amber-500' :
                  role === 'partner' ? 'bg-emerald-500/15 text-emerald-500' :
                  role === 'delivery' ? 'bg-cyan-500/15 text-cyan-500' :
                  'bg-brand-500/15 text-brand-500'
                }`}>
                  {role === 'admin' ? <ShieldCheck className="w-7 h-7 text-amber-500" /> :
                   role === 'partner' ? <UtensilsCrossed className="w-7 h-7 text-emerald-500" /> :
                   role === 'delivery' ? <Bike className="w-7 h-7 text-cyan-500" /> :
                   <Sparkles className="w-7 h-7 text-brand-500" />}
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {role === 'admin' ? 'Super Admin Portal' : 
                   role === 'partner' ? 'Restaurant Portal' : 
                   role === 'delivery' ? 'Delivery Partner Portal' : 'Welcome Back'}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1 font-medium">
                  {role === 'admin' ? 'Platform Management & System Control' : 
                   role === 'partner' ? 'Access your kitchen management suite' : 
                   role === 'delivery' ? 'Access your rider assignments & earnings' : 'Sign in to place orders & track meals'}
                </p>
              </div>

              {/* Role Toggle Tabs */}
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl mb-6 relative border border-slate-200/60 dark:border-slate-700/60">
                <div 
                  className="absolute inset-y-1.5 bg-white dark:bg-slate-700 rounded-xl shadow-md transition-all duration-300 ease-out z-0"
                  style={{
                    width: 'calc(25% - 4.5px)',
                    transform: `translateX(calc(${['customer', 'delivery', 'partner', 'admin'].indexOf(role) * 100}% + ${['customer', 'delivery', 'partner', 'admin'].indexOf(role) * 4}px))`
                  }}
                />
                
                {[
                  { id: 'customer', label: 'Customer' },
                  { id: 'delivery', label: 'Delivery' },
                  { id: 'partner', label: 'Partner' },
                  { id: 'admin', label: 'Admin' }
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoleChange(r.id)}
                    className={`flex-1 py-2 text-xs font-bold relative z-10 transition-colors duration-200 ${
                      role === r.id 
                        ? (role === 'admin' ? 'text-amber-500 dark:text-amber-400' : 'text-brand-600 dark:text-brand-400')
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              {/* Error Banners */}
              {errorParam === 'admin_mismatch' && (
                <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 p-3 rounded-xl text-xs font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Admin portal selected. Please authenticate with your Admin credentials.</span>
                </div>
              )}
              {errorMessage && (
                <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 p-3 rounded-xl text-xs font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* 1-Click Quick Demo Login Button */}
              <div className="mb-5">
                <button
                  type="button"
                  onClick={() => handleQuickLogin(role)}
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-bold text-xs uppercase tracking-wider shadow-lg active:scale-[0.98] transition-all ${
                    role === 'admin'
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 shadow-amber-500/25'
                      : role === 'partner'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-emerald-500/25'
                      : role === 'delivery'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-cyan-500/25'
                      : 'bg-gradient-to-r from-brand-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 shadow-brand-500/25'
                  }`}
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>1-Click {role === 'admin' ? 'Super Admin' : role === 'partner' ? 'Restaurant Partner' : role === 'delivery' ? 'Delivery Rider' : 'Customer'} Login</span>
                </button>
              </div>

              {/* Mode Switcher: Direct vs Clerk */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setAuthMode('direct')}
                  className={`pb-1 transition-colors border-b-2 ${authMode === 'direct' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                  Live DB Credentials
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('clerk')}
                  className={`pb-1 transition-colors border-b-2 ${authMode === 'clerk' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                  Clerk / SSO Login
                </button>
              </div>

              {authMode === 'direct' ? (
                /* Direct Database Authentication Form */
                <form onSubmit={handleDirectLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={role === 'admin' ? 'admin@appsica.com' : 'you@example.com'}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                        Password
                      </label>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input 
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold text-xs uppercase tracking-wider shadow-lg active:scale-[0.98] transition-all disabled:opacity-60 ${
                      role === 'admin'
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-amber-500/25'
                        : 'bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 shadow-brand-500/25'
                    }`}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Signing In...</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In to {role === 'admin' ? 'Super Admin Portal' : role === 'partner' ? 'Partner Suite' : role === 'delivery' ? 'Delivery Dashboard' : 'Account'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="text-center pt-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Don't have an account?{' '}
                      <Link 
                        to={`/signup?role=${role}${redirectParam ? `&redirect=${encodeURIComponent(redirectParam)}` : ''}`}
                        className="text-brand-600 dark:text-brand-400 font-bold hover:underline"
                      >
                        Sign up here
                      </Link>
                    </p>
                  </div>
                </form>
              ) : (
                /* Clerk SSO / Auth Integration */
                <div className="w-full max-w-full overflow-x-hidden pt-1">
                  <SignIn 
                    routing="path" 
                    path="/login" 
                    signUpUrl={redirectParam ? `/signup?redirect=${encodeURIComponent(redirectParam)}&role=${role}` : `/signup?role=${role}`} 
                    forceRedirectUrl={redirectParam ? `/auth-sync?role=${role}&redirect=${encodeURIComponent(redirectParam)}` : `/auth-sync?role=${role}`}
                    appearance={{
                      variables: {
                        colorPrimary: '#f97316',
                        colorBackground: 'transparent',
                        colorText: 'inherit',
                        colorInputBackground: 'transparent',
                        fontFamily: 'inherit',
                      },
                      elements: {
                        rootBox: "w-full",
                        card: "shadow-none border-0 bg-transparent p-0 w-full",
                        headerTitle: "hidden",
                        headerSubtitle: "hidden",
                        dividerRow: "my-4",
                        formButtonPrimary: "bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-lg shadow-brand-500/30 transition-all active:scale-95 py-3 rounded-xl text-xs font-bold uppercase tracking-wider w-full min-h-[44px] mt-2",
                        socialButtonsBlockButton: "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all py-3 rounded-xl shadow-sm text-slate-700 dark:text-slate-200 w-full",
                        socialButtonsBlockButtonText: "font-bold text-xs",
                        dividerLine: "bg-slate-200 dark:bg-slate-700",
                        dividerText: "text-slate-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-widest",
                        formFieldLabel: "text-xs text-slate-700 dark:text-slate-300 font-bold mb-1.5",
                        formFieldInput: "bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all shadow-inner outline-none w-full box-border",
                        footerActionText: "text-xs text-slate-500 dark:text-slate-400",
                        footerActionLink: "text-xs text-brand-600 dark:text-brand-400 font-bold hover:text-brand-700 transition-colors",
                      }
                    }}
                  />
                </div>
              )}

            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
