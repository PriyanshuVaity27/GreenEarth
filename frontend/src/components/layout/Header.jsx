// client/src/components/layout/Header.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Input, Button } from '../ui/button'; // Placeholder UI

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // The Search bar at the top left (global search)
  const SearchBar = () => (
      <div className="relative w-96">
          <Input 
              type="search" 
              placeholder="Search..." 
              className="pl-10 rounded-full border-gray-300" 
          />
          {/* Icon placeholder */}
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span> 
      </div>
  );
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between p-3 bg-white border-b shadow-sm h-16 sticky top-0 z-10">
      <SearchBar />

      <div className="flex items-center space-x-4">
        {/* Bell Icon for Notifications/Pending Actions */}
        <span className="text-gray-500 hover:text-primary-blue cursor-pointer relative">🔔</span> 
        
        {/* User Info */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <div className="text-right">
            <p className="text-sm font-medium text-text-dark">{user?.username || 'Guest'}</p>
            <p className="text-xs text-gray-500">{user?.role || 'Role'}</p>
          </div>
          <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-primary-blue font-bold">
            {/* User Initial */}
            {user?.username?.[0].toUpperCase() || 'J'}
          </div>
        </div>
        
        <Button 
          onClick={handleLogout}
          className="text-sm px-3 py-1 bg-red-600 hover:bg-red-700"
        >
          Sign out
        </Button>
      </div>
    </header>
  );
};

export default Header;