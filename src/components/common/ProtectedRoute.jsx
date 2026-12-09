import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles, requireKyc }) => {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    // Preserve current destination and redirect to login
    const targetUrl = location.pathname + location.search;
    const isSpecialPortal = location.pathname.startsWith('/admin')
      ? 'admin'
      : location.pathname.startsWith('/delivery')
      ? 'delivery'
      : location.pathname.startsWith('/partner')
      ? 'partner'
      : 'customer';

    const redirectPath = `/login?redirect=${encodeURIComponent(targetUrl)}&role=${isSpecialPortal}`;
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to default landing pages depending on role
    if (user?.role === 'admin') {
      return <Navigate to="/admin" replace />;
    } else if (user?.role === 'delivery') {
      return <Navigate to="/delivery" replace />;
    } else if (user?.role === 'partner') {
      return <Navigate to="/partner" replace />;
    }
    return <Navigate to="/" replace />;
  }

  if (requireKyc && user?.role === 'delivery' && user?.kyc?.status !== 'approved') {
    return <Navigate to="/delivery/onboarding" replace />;
  }

  return children;
};

export default ProtectedRoute;

