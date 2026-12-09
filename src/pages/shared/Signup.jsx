import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Bike, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SignUp } from '@clerk/clerk-react';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useSettings } from '../../context/SettingsContext.jsx';
import signupBanner from '../../assets/signup_banner.png';

import { useLocation } from 'react-router-dom';

const Signup = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const redirectParam = searchParams.get('redirect');
  const roleParam = searchParams.get('role');

  const [role, setRole] = useState(() => {
    if (roleParam && ['customer', 'delivery', 'partner', 'admin'].includes(roleParam)) return roleParam;
    return 'customer';
  }); // Default role is always customer/user

  const { theme, toggleTheme } = useTheme();
  const { settings } = useSettings();

  return (
    <div className="min-h-screen lg:h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans relative">
      
      {/* Theme Toggle Button */}
      <button 
        onClick={toggleTheme}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2.5 sm:p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-lg text-slate-600 dark:text-slate-300 hover:text-brand-500 hover:scale-110 transition-all border border-slate-200 dark:border-slate-700"
      >
        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
      
      {/* Left Panel: Hero Banner (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden flex-col justify-between p-12 lg:p-16 h-full">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-105 filter brightness-[0.4]" 
          style={{ backgroundImage: `url(${signupBanner})` }} 
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-700/60 via-slate-900/90 to-slate-950/95 z-10" />

        {/* Brand Header */}
        <Link to="/" className="absolute top-8 left-8 z-20 flex items-center gap-2.5 group">
          {settings.logoUrl ? (
            <img src={settings.logoUrl} alt="Logo" className="h-8 object-contain" />
          ) : (
            <span className="text-3xl font-black italic tracking-tighter text-white">
              {settings.siteTitle || 'Appsica'}
            </span>
          )}
        </Link>

        {/* Middle Value Proposition */}
        <div className="relative z-20 my-auto max-w-md h-48">
          <AnimatePresence mode="wait">
            {role === 'customer' ? (
              <motion.div
                key="customer-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5" /> Premium Food Delivery
                </span>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
                  Join Appsica, <br />
                  <span className="bg-gradient-to-r from-brand-400 to-rose-300 bg-clip-text text-transparent">
                    taste the difference.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
                  Sign up today to explore hundreds of top-rated local restaurants and get exclusive early-bird discounts on your first order.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="delivery-hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20 backdrop-blur-md">
                  <Bike className="w-3.5 h-3.5" /> Become a Partner
                </span>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
                  Drive your way to <br />
                  <span className="bg-gradient-to-r from-brand-400 to-rose-300 bg-clip-text text-transparent">
                    financial freedom.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
                  Join our fleet of delivery partners. Enjoy flexible hours, instant payouts, and competitive earnings per delivery.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Statistics */}
        <div className="relative z-20 flex items-center gap-8 border-t border-white/10 pt-6">
          <div>
            <div className="text-xl lg:text-2xl font-extrabold text-white">30m</div>
            <div className="text-xs text-slate-400">Average Delivery</div>
          </div>
          <div>
            <div className="text-xl lg:text-2xl font-extrabold text-white">500+</div>
            <div className="text-xs text-slate-400">Restaurants</div>
          </div>
          <div>
            <div className="text-xl lg:text-2xl font-extrabold text-white">4.9 ★</div>
            <div className="text-xs text-slate-400">App Rating</div>
          </div>
        </div>
      </div>

      {/* Right Panel: Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 py-10 sm:p-6 lg:p-12 bg-slate-50 dark:bg-slate-950 min-h-screen lg:min-h-0 lg:h-full lg:overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto space-y-5 lg:space-y-4"
        >
          {/* Mobile Header Logo */}
          <div className="flex justify-between items-center w-full max-w-md lg:max-w-xl mx-auto mb-10 mt-6 lg:mt-0">
            <div className="lg:hidden flex items-center gap-2">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt="Logo" className="h-7 object-contain" />
              ) : (
                <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  {settings.siteTitle || 'Appsica'}
                </span>
              )}
            </div>
          </div>

          {/* Actual Form Container */}
          <div className="relative group">
            {/* Glowing effect behind form */}
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-500/20 to-rose-500/20 rounded-[2.5rem] blur-xl opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl border border-white/40 dark:border-slate-800/60 p-6 sm:p-10 rounded-3xl shadow-2xl shadow-slate-200/40 dark:shadow-black/40 w-full max-w-full overflow-hidden">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {role === 'customer' ? 'Create an account' : role === 'partner' ? 'Partner Registration' : role === 'admin' ? 'Admin Registration' : 'Apply to Deliver'}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-medium">
                  {role === 'customer' ? 'Join Appsica and start ordering today' : role === 'partner' ? 'Grow your business with Appsica' : role === 'admin' ? 'Register for administrative access' : 'Start your journey as a delivery partner'}
                </p>
              </div>

              {/* Premium Role Toggle */}
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl mb-8 relative border border-slate-200/50 dark:border-slate-700/50">
                <div 
                  className="absolute inset-y-1.5 bg-white dark:bg-slate-700 rounded-xl shadow-md transition-all duration-500 ease-out z-0"
                  style={{
                    width: 'calc(25% - 4.5px)',
                    transform: `translateX(calc(${['customer', 'delivery', 'partner', 'admin'].indexOf(role) * 100}% + ${['customer', 'delivery', 'partner', 'admin'].indexOf(role) * 4}px))`
                  }}
                />
                
                {[
                  { id: 'customer', label: 'Customer' },
                  { id: 'delivery', label: 'Delivery' },
                  { id: 'partner', label: 'Restaurant' },
                  { id: 'admin', label: 'Admin' }
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => { setRole(r.id); localStorage.setItem('auth_role', r.id); }}
                    className={`flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-xs md:text-sm font-bold relative z-10 transition-colors duration-300 ${role === r.id ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="w-full max-w-full overflow-x-hidden">
                <SignUp 
                  routing="path" 
                  path="/signup" 
                  signInUrl={redirectParam ? `/login?redirect=${encodeURIComponent(redirectParam)}&role=${role}` : `/login?role=${role}`} 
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
                      formButtonPrimary: "bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-lg shadow-brand-500/30 transition-all active:scale-95 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider w-full min-h-[48px] mt-2",
                      socialButtonsBlockButton: "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all py-3.5 rounded-xl shadow-sm hover:shadow-md text-slate-700 dark:text-slate-200 w-full",
                      socialButtonsBlockButtonText: "font-bold text-sm",
                      dividerRow: "my-6",
                      dividerLine: "bg-slate-200 dark:bg-slate-700",
                      dividerText: "text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-widest",
                      formFieldLabel: "text-sm text-slate-700 dark:text-slate-300 font-bold mb-2",
                      formFieldInput: "bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all shadow-inner outline-none w-full box-border",
                      footerActionText: "text-sm text-slate-500 dark:text-slate-400",
                      footerActionLink: "text-sm text-brand-600 dark:text-brand-400 font-bold hover:text-brand-700 dark:hover:text-brand-300 transition-colors",
                      identityPreviewText: "text-sm text-slate-700 dark:text-slate-300 font-semibold",
                      identityPreviewEditButtonIcon: "text-brand-500 w-4 h-4 hover:scale-110 transition-transform",
                      formFieldInputShowPasswordButton: "text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 right-2 hover:bg-transparent focus:bg-transparent",
                      formFieldInputShowPasswordIcon: "w-4 h-4",
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* Back to Sign In Link */}
          <div className="text-center text-xs text-slate-400 dark:text-slate-500 border-t border-slate-200/60 dark:border-slate-900 pt-4">
            Already have an account?{' '}
            <Link to={redirectParam ? `/login?redirect=${encodeURIComponent(redirectParam)}` : "/login"} className="text-brand-500 font-bold hover:text-brand-600 transition-colors">
              Sign in
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
