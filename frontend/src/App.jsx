import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';

// Layouts
import AppLayout from './components/layout/AppLayout';

// Private Route Component
import PrivateRoute from './routes/PrivateRoute';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <PrivateRoute allowedRoles={['admin']}>
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                {/* Add more admin routes here */}
              </Routes>
            </AppLayout>
          </PrivateRoute>
        }
      />
      
      {/* Employee Routes */}
      <Route
        path="/employee/*"
        element={
          <PrivateRoute allowedRoles={['employee']}>
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<EmployeeDashboard />} />
                {/* Add more employee routes here */}
              </Routes>
            </AppLayout>
          </PrivateRoute>
        }
      />
      
      {/* Default Redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;