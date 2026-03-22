import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';

interface HeaderProps { 
  title: string; 
  subtitle?: string; 
  onMenuClick: () => void;
}

export default function Header({ title, subtitle, onMenuClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100 flex items-center justify-between sticky top-0 z-40 h-20 px-4 md:px-8">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-all hover:scale-105 active:scale-95 border border-gray-200"
        >
          <Menu size={20} />
        </button>

        <div className="select-none overflow-hidden">
          <h1 className="text-xl font-bold text-gray-900 leading-none truncate max-w-[150px] sm:max-w-none">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-gray-400 mt-1 font-medium truncate sm:block hidden">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 w-48 lg:w-72 focus-within:w-80 group transition-all duration-300">
          <Search size={16} className="text-gray-400 group-focus-within:text-green-600" />
          <input
            type="text"
            placeholder="Search platform..."
            className="bg-transparent text-sm outline-none text-gray-700 w-full font-medium"
          />
        </div>
        
        <button className="md:hidden p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl border border-gray-100">
           <Search size={18} />
        </button>

        <button className="relative p-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-all hover:scale-105 active:scale-95 group">
          <Bell size={20} className="text-gray-600 group-hover:text-green-600" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-2 ring-red-500/10"></span>
        </button>
      </div>
    </header>
  );
}
