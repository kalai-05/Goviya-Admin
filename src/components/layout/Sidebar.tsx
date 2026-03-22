import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, TrendingUp, ShoppingCart, 
  Users, Leaf, LogOut, BarChart3, X, Menu
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/prices', icon: TrendingUp, label: 'Market Prices' },
  { path: '/transactions', icon: ShoppingCart, label: 'Transactions' },
  { path: '/users', icon: Users, label: 'Users' },
  { path: '/listings', icon: Leaf, label: 'Listings' },
  { path: '/revenue', icon: BarChart3, label: 'Revenue' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0f2419] transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* Logo & Close (Mobile) */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌾</span>
            <div>
              <div className="text-white font-semibold text-lg leading-tight">Goviya</div>
              <div className="text-green-400 text-xs">Admin Portal</div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/60 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-150
                 ${isActive 
                   ? 'bg-green-600 text-white font-medium shadow-lg shadow-green-900/20' 
                   : 'text-white/60 hover:bg-white/10 hover:text-white'
                 }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-3 px-4 py-3 text-white/60 text-sm mb-2 hover:bg-white/5 rounded-xl transition-colors cursor-pointer capitalize">
            <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-white text-xs font-medium border border-white/10">A</div>
            <div className="truncate">
              <div className="text-white text-sm font-medium">Administrator</div>
              <div className="text-xs opacity-75 truncate text-green-400">goviya.lk</div>
            </div>
          </div>
          <button className="flex items-center gap-3 px-4 py-2 text-white/40 hover:text-red-400 text-sm w-full transition-colors group">
            <LogOut size={16} className="group-hover:scale-110 transition-transform" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
