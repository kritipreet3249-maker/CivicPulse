import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AccessDenied from '../pages/public/AccessDenied';

const ProtectedRoute = ({ children, allowedRoles = null }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <AccessDenied requiredRoles={allowedRoles} currentRole={user.role} />;
  }

  return children;
};

export default ProtectedRoute;
