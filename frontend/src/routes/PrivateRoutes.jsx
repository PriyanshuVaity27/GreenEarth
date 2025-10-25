// client/src/routes/PrivateRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppLayout from '../components/layout/AppLayout';

/**
 * Wraps routes, checks authentication, authorizes role, and applies the AppLayout.
 * The <Outlet /> is used to render nested routes.
 */
const PrivateRoute = ({ allowedRoles }) => {
  const { isAuthenticated, user, isEmployee } = useAuth();
  
  // 1. Not Authenticated: Redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 2. Authenticated but Unauthorized Role:
  const isAuthorized = user && allowedRoles.includes(user.role);

  if (!isAuthorized) {
    // Redirect unauthorized users (e.g., an Employee trying to hit /admin/dashboard)
    const redirectPath = isEmployee ? '/employee/dashboard' : '/admin/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  // 3. Authenticated and Authorized: Render the Layout and the nested routes
  // Outlet renders the specific <Route element={<Component />} /> defined in index.jsx
  return (
    <AppLayout>
      <Outlet /> 
    </AppLayout>
  );
};

export default PrivateRoute;