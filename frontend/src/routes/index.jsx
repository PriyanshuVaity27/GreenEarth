// client/src/routes/index.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Login from '../pages/Login';
import AdminDashboard from '../pages/admin/AdminDashboard';
import EmployeeDashboard from '../pages/employee/EmployeeDashboard';
import LeadsPage from '../pages/leads/LeadsPage';
import ContactsPage from '../pages/contacts/ContactsPage';
import DevelopersPage from '../pages/developers/DevelopersPage';
import ProjectsPage from '../pages/projects/ProjectsPage';
import InventoryPage from '../pages/inventory/InventoryPage';
import LandPage from '../pages/land/LandPage';
import PendingActionsPage from '../pages/pendingActions/PendingActionsPage'; 
import UserManagementPage from '../pages/admin/UserManagementPage'; // New Page for Admin

// Component Imports
import PrivateRoute from './PrivateRoute';

const AppRouter = () => {
  return (
    <Routes>
      {/* 1. Public Route */}
      <Route path="/login" element={<Login />} />
      
      {/* 2. Admin Routes (Uses PrivateRoute to wrap routes in AppLayout) */}
      <Route element={<PrivateRoute allowedRoles={['admin']} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        {/* Admin Pages: Full CRUD and all data visibility */}
        <Route path="/admin/leads" element={<LeadsPage />} />
        <Route path="/admin/contacts" element={<ContactsPage />} />
        <Route path="/admin/developers" element={<DevelopersPage />} />
        <Route path="/admin/projects" element={<ProjectsPage />} />
        <Route path="/admin/inventory" element={<InventoryPage />} />
        <Route path="/admin/land" element={<LandPage />} />
        <Route path="/admin/pending-actions" element={<PendingActionsPage />} />
        <Route path="/admin/user-management" element={<UserManagementPage />} />
        
        {/* Default Admin Redirect */}
        <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>

      {/* 3. Employee Routes (Uses PrivateRoute to wrap routes in AppLayout) */}
      <Route element={<PrivateRoute allowedRoles={['employee']} />}>
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
        {/* Employee Pages: Restricted visibility, direct Create, but Update/Delete sends to Pending Actions */}
        <Route path="/employee/leads" element={<LeadsPage />} />
        <Route path="/employee/contacts" element={<ContactsPage />} />
        <Route path="/employee/developers" element={<DevelopersPage />} />
        <Route path="/employee/projects" element={<ProjectsPage />} />
        <Route path="/employee/inventory" element={<InventoryPage />} />
        <Route path="/employee/land" element={<LandPage />} />
        {/* Employee does NOT see the Pending Actions queue itself */}
        
        {/* Default Employee Redirect */}
        <Route path="/employee/*" element={<Navigate to="/employee/dashboard" replace />} />
      </Route>
      
      {/* 4. Root/Fallback Redirects */}
      {/* Redirects authenticated users to their respective dashboards */}
      <Route path="/" element={<RoleBasedRedirect />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

// Helper component to redirect authenticated users based on role
const RoleBasedRedirect = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={isAdmin ? "/admin/dashboard" : "/employee/dashboard"} replace />;
};

export default AppRouter;