// client/src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } = '../context/AuthContext';
import LoginForm from '../components/features/auth/LoginForm'; 

const LoginPage = () => {
  const { isAuthenticated } = useAuth();

  // If already authenticated, redirect to the dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900">Sign in to BuildFlowCRM</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;