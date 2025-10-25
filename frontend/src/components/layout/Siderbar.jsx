// client/src/components/layout/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Define the navigation items
const adminNavItems = [
  { name: 'Dashboard', path: 'dashboard' },
  { name: 'Leads', path: 'leads' },
  { name: 'Contacts', path: 'contacts' },
  { name: 'Developers', path: 'developers' },
  { name: 'Projects', path: 'projects' },
  { name: 'Inventory', path: 'inventory' },
  { name: 'Land', path: 'land' },
  { name: 'Pending Actions', path: 'pending-actions' }, // Admin only
  { name: 'User Management', path: 'user-management' }, // Admin only
];

const employeeNavItems = [
  { name: 'Dashboard', path: 'dashboard' },
  { name: 'Leads', path: 'leads' },
  { name: 'Contacts', path: 'contacts' },
  { name: 'Developers', path: 'developers' },
  { name: 'Projects', path: 'projects' },
  { name: 'Inventory', path: 'inventory' },
  { name: 'Land', path: 'land' },
];

const Sidebar = () => {
  const { isAdmin } = useAuth();
  const baseRoute = isAdmin ? '/admin' : '/employee';
  const navItems = isAdmin ? adminNavItems : employeeNavItems;

  return (
    <div className="w-64 bg-white shadow-xl flex-shrink-0">
      <div className="h-20 flex items-center justify-center border-b">
        <span className="text-2xl font-bold text-blue-800">BuildFlowCRM</span>
      </div>
      <nav className="p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={`${baseRoute}/${item.path}`}
            className={({ isActive }) =>
              `flex items-center px-4 py-2.5 rounded-lg transition duration-200 
              ${isActive 
                ? 'bg-blue-500 text-white font-semibold' 
                : 'text-gray-600 hover:bg-gray-200'}`
            }
            end={item.path === 'dashboard'} // Use 'end' for exact matching on dashboard
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;