import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../store/authSlice.js';
import API from '../../services/api.js';
import { Loader2 } from 'lucide-react';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);

  useEffect(() => {
    const processToken = async () => {
      const token = searchParams.get('token');
      const redirect = searchParams.get('redirect');
      const errParam = searchParams.get('error');

      if (errParam) {
        setError(errParam);
        return;
      }

      if (!token) {
        navigate('/login', { replace: true });
        return;
      }

      try {
        // Decode user payload from JWT token
        let user = null;
        try {
          const base64Url = token.split('.')[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          );
          const decoded = JSON.parse(jsonPayload);
          user = {
            id: decoded.id,
            _id: decoded.id,
            name: decoded.name || 'User',
            email: decoded.email,
            role: decoded.role || 'user'
          };
        } catch (e) {
          console.warn('Could not decode JWT locally, fetching profile:', e);
        }

        // Fetch fresh profile from API if possible
        try {
          const res = await API.get('/user/profile', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.data) {
            user = res.data;
          }
        } catch (e) {
          // If API fails, keep decoded user
        }

        if (!user) {
          throw new Error('Invalid authentication token');
        }

        dispatch(setCredentials({ user, token }));

        // Navigate based on redirect parameter or user role
        if (redirect && redirect.startsWith('/')) {
          navigate(redirect, { replace: true });
        } else if (user.role === 'admin') {
          navigate('/admin', { replace: true });
        } else if (user.role === 'delivery') {
          navigate('/delivery', { replace: true });
        } else if (user.role === 'partner') {
          navigate('/partner', { replace: true });
        } else {
          navigate('/', { replace: true });
        }
      } catch (err) {
        console.error('Auth callback error:', err);
        setError('Authentication failed. Please try logging in again.');
      }
    };

    processToken();
  }, [searchParams, navigate, dispatch]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-center">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl max-w-md w-full border border-rose-200 dark:border-rose-900">
          <h2 className="text-xl font-bold text-rose-600 mb-2">Authentication Failed</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">{error}</p>
          <button
            onClick={() => navigate('/login', { replace: true })}
            className="px-6 py-2.5 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 transition-colors"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 gap-4">
      <Loader2 className="w-10 h-10 animate-spin text-brand-500" />
      <p className="text-slate-500 font-medium">Authenticating and redirecting...</p>
    </div>
  );
};

export default AuthCallback;
