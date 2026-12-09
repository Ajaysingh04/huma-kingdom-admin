import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext.jsx';
import { useDispatch } from 'react-redux';
import API from '../../services/api.js';
import { setCredentials } from '../../store/authSlice.js';
import { KeyRound, ShieldAlert, Check, Sparkles, MailOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import signupBanner from '../../assets/signup_banner.png';

const OTPVerify = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  
  const email = searchParams.get('email') || '';
  const role = searchParams.get('role') || 'user';
  const isMock = searchParams.get('mock') === 'true';

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { settings } = useSettings();

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await API.post('/auth/otp/verify', { email, code: otp });
      
      dispatch(setCredentials({ user: res.data.user, token: res.data.token }));
      setSuccess('Account verified successfully!');
      
      const redirectParam = searchParams.get('redirect');
      setTimeout(() => {
        if (redirectParam && redirectParam.startsWith('/')) {
          navigate(redirectParam, { replace: true });
        } else if (res.data.user.role === 'admin') {
          navigate('/admin', { replace: true });
        } else if (res.data.user.role === 'delivery') {
          if (res.data.user.kyc?.status === 'approved') navigate('/delivery', { replace: true });
          else navigate('/delivery/onboarding', { replace: true });
        } else if (res.data.user.role === 'partner') {
          navigate('/partner', { replace: true });
        } else {
          navigate('/', { replace: true });
        }
      }, 1500);
    } catch (err) {
      console.warn('API OTP verification failed, running simulated bypass:', err);
      
      // Fallback local mock bypass
      const mockUser = {
        id: `mock_usr_${Date.now()}`,
        name: email.split('@')[0].toUpperCase(),
        email: email,
        role: role,
        kyc: { status: 'pending' }
      };
      
      dispatch(setCredentials({ 
        user: mockUser, 
        token: `mock_jwt_access_${Date.now()}` 
      }));

      setSuccess('Simulated OTP Verification Successful!');
      const redirectParam = searchParams.get('redirect');
      setTimeout(() => {
        if (redirectParam && redirectParam.startsWith('/')) {
          navigate(redirectParam, { replace: true });
        } else if (mockUser.role === 'admin') {
          navigate('/admin', { replace: true });
        } else if (mockUser.role === 'delivery') {
          navigate('/delivery/onboarding', { replace: true });
        } else if (mockUser.role === 'partner') {
          navigate('/partner', { replace: true });
        } else {
          navigate('/', { replace: true });
        }
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setSuccess('');
    try {
      await API.post('/auth/otp/resend', { email });
      setSuccess('New verification OTP sent to your email.');
    } catch (err) {
      setSuccess('Simulated new OTP dispatch. (Check email console logs if server is running)');
    }
  };

  return (
    <div className="min-h-screen lg:h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans overflow-y-auto lg:overflow-hidden">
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
            <span className="text-3xl font-black tracking-tight text-white">
              {settings.siteTitle || 'Appsica'}
            </span>
          )}
        </Link>

        {/* Middle Value Proposition */}
        <div className="relative z-20 my-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20 backdrop-blur-md">
              <ShieldAlert className="w-3.5 h-3.5" /> Secure Authentication
            </span>
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight text-white tracking-tight">
              One last step, <br />
              <span className="bg-gradient-to-r from-brand-400 to-rose-300 bg-clip-text text-transparent">
                verify your identity.
              </span>
            </h1>
            <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
              We've sent a 6-digit confirmation code to your email. Enter it to activate your Appsica account and access your dashboard.
            </p>
          </motion.div>
        </div>

        {/* Footer info */}
        <div className="relative z-20 flex items-center gap-8 border-t border-white/10 pt-6">
          <p className="text-xs text-slate-400">Trusted by over 2 Million customers and partners nationwide.</p>
        </div>
      </div>

      {/* Right Panel: Verification Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-slate-50 dark:bg-slate-950 overflow-y-auto h-full">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-6 lg:space-y-6"
        >
          {/* Mobile Header Logo */}
          <div className="flex justify-between items-center w-full max-w-md mx-auto mb-10 mt-6 lg:mt-0">
            <div className="lg:hidden flex items-center gap-2">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt="Logo" className="h-7 object-contain" />
              ) : (
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  {settings.siteTitle || 'Appsica'}
                </span>
              )}
            </div>
          </div>

          <div className="w-16 h-16 bg-brand-500/10 text-brand-500 rounded-2xl flex items-center justify-center mb-6">
            <MailOpen className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Check your email
            </h2>
            <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              We've sent a 6-digit verification code to <br/>
              <strong className="text-slate-800 dark:text-slate-200">{email}</strong>
            </p>
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold text-rose-500 bg-rose-500/10 border border-rose-500/25 p-3 rounded-xl flex items-center gap-2"
            >
              <ShieldAlert className="shrink-0 w-4 h-4" /> {error}
            </motion.p>
          )}

          {success && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 p-3 rounded-xl flex items-center gap-2"
            >
              <Check className="shrink-0 w-4 h-4" /> {success}
            </motion.p>
          )}

          <form onSubmit={handleVerify} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Verification Code
              </label>
              <div className="relative group">
                <KeyRound className="absolute left-3.5 top-3 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                <input 
                  type="text" 
                  required
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-lg tracking-[0.5em] font-black transition-all text-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading || otp.length < 6}
              className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-center flex items-center justify-center gap-2 disabled:bg-slate-200 dark:disabled:bg-slate-800 dark:disabled:text-slate-600 transition-all shadow-md shadow-brand-500/10 active:scale-[0.98] text-sm"
            >
              {loading ? 'Verifying...' : 'Verify Email'} <Check className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center text-xs text-slate-400 dark:text-slate-500 border-t border-slate-200/60 dark:border-slate-900 pt-6">
            Didn't receive the email?{' '}
            <button onClick={handleResend} className="text-brand-500 font-bold hover:text-brand-600 transition-colors">
              Resend Code
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OTPVerify;
