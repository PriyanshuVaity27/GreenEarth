// client/src/components/layout/AppLayout.jsx
import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';

const AppLayout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* 1. Sidebar */}
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 2. Header */}
        <Header />
        
        {/* 3. Main Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <div className="container mx-auto px-6 py-8">
            {children}
          </div>
        </main>

        {/* 4. Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default AppLayout;