import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Crown, Lock, Mail, ArrowRight, Loader2, AlertCircle, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { setCredentials } from '../../store/authSlice.js';
import API from '../../services/api.js';

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchParams = new URLSearchParams(location.search);
  const redirectParam = searchParams.get('redirect');

  const [email, setEmail] = useState('admin@humakingdom.com');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleAdminLogin = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await API.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password,
        portal: 'admin'
      });

      if (res.data?.success && res.data?.token) {
        const loggedUser = res.data.user;
        if (loggedUser?.role !== 'admin') {
          setErrorMessage('Access denied. Admin credentials required.');
          setLoading(false);
          return;
        }
        dispatch(setCredentials({ user: loggedUser, token: res.data.token }));
        navigate(redirectParam || '/admin', { replace: true });
      } else {
        setErrorMessage('Invalid admin credentials.');
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || 'Unable to sign in. Please verify Admin email & password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md bg-[#111116] border border-[#D4AF37]/35 rounded-3xl p-8 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F5D061] to-[#B8860B] flex items-center justify-center shadow-lg mb-3">
            <Crown className="w-7 h-7 text-[#070709]" />
          </div>
          <h1 className="text-2xl font-black tracking-wider text-[#D4AF37]">HUMA KINGDOM</h1>
          <p className="text-xs text-zinc-400 mt-1">Admin Control Portal • Authorized Access Only</p>
        </div>

        <div className="flex items-center justify-center gap-2 bg-[#181820] border border-[#D4AF37]/25 rounded-xl py-2 px-3 mb-6">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-zinc-200">Admin Authentication</span>
        </div>

        {errorMessage && (
          <div className="flex items-center gap-2 bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-semibold px-3.5 py-2.5 rounded-xl mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#F3E5AB] mb-1.5">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@humakingdom.com"
                required
                className="w-full bg-[#181820] border border-[#D4AF37]/30 focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#F3E5AB] mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Admin Password"
                required
                className="w-full bg-[#181820] border border-[#D4AF37]/30 focus:border-[#D4AF37] rounded-xl pl-10 pr-10 py-3 text-sm text-white outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-900/30 cursor-pointer disabled:opacity-60 mt-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Sign In to Admin Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-[11px] text-center text-zinc-500 mt-6">
          Huma Kingdom • The Royal Taste of Nature
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
