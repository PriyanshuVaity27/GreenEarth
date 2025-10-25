// client/src/pages/admin/AdminDashboard.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import StatsCard from '../../components/features/dashboard/StatsCard'; // Placeholder

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard Overview</h1>
      <p className="mb-8 text-gray-600">
        You have **full access** to all data and management controls. Review pending actions below.
      </p>

      {/* Admin Stats: Overall system numbers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Total Leads" value="1,250" trend="+15%" />
        <StatsCard title="Total Inventory" value="450" trend="-2%" />
        <StatsCard title="Total Employees" value="5" trend="N/A" />
        <StatsCard title="Pending Approvals" value="12" highlight={true} link="/admin/pending-actions" />
      </div>

      {/* Quick Access to Pending Actions (Crucial for Admin) */}
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Pending Employee Actions</h2>
      {/* Placeholder for Pending Actions List */}
      <div className="bg-white p-4 rounded-lg shadow min-h-[300px]">
        List of 12 Pending Updates/Deletions...
      </div>
    </div>
  );
};

export default AdminDashboard;