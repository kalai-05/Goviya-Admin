import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Goviya platform overview' },
  '/prices': { title: 'Market Prices', subtitle: 'Manage daily crop prices' },
  '/transactions': { title: 'Transactions', subtitle: 'All orders and deals' },
  '/users': { title: 'Users', subtitle: 'Farmers, buyers and shops' },
  '/listings': { title: 'Listings', subtitle: 'Active produce listings' },
  '/revenue': { title: 'Revenue Report', subtitle: 'Commission and earnings' },
};

export default function Layout({ children }: { children?: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pageInfo = pageTitles[location.pathname] 
    || { title: 'Goviya Admin', subtitle: '' };

  // Close sidebar on path change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      {/* Sidebar - Handles its own responsive state */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64 relative overflow-hidden transition-all duration-300">
        
        {/* Header - Fixed to top */}
        <Header 
          title={pageInfo.title} 
          subtitle={pageInfo.subtitle} 
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Scrollable Main Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-10">
          <div className="max-w-[1600px] mx-auto w-full">
            {children || <Outlet />}
          </div>
        </main>
      </div>
    </div>
  );
}
