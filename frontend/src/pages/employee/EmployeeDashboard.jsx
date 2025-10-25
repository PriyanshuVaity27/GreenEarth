// client/src/pages/employee/EmployeeDashboard.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import StatsCard from '../../components/features/dashboard/StatsCard'; // Placeholder

const EmployeeDashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Dashboard</h1>
      <p className="mb-8 text-gray-600">
        Welcome back, {user.username}! Here is an overview of the data managed by you and your boss.
      </p>

      {/* Employee Stats: Focus on personal/assigned metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatsCard title="My Active Leads" value="85" trend="+5 new" />
        <StatsCard title="My Deals Closed" value="3" trend="MoM" />
        <StatsCard title="Pending Requests" value="3" highlight={false} />
        <StatsCard title="Shared Data View" value="Enabled" trend="Admin Data" />
      </div>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">My Recent Activity</h2>
      {/* Placeholder for Recent Activity */}
      <div className="bg-white p-4 rounded-lg shadow min-h-[300px]">
        List of recent leads created, contacts updated, etc.
      </div>
    </div>
  );
};

export default EmployeeDashboard;