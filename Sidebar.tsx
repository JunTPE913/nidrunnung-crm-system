import React from 'react';
import { UserPlus, Users, BarChart2, Activity } from 'lucide-react';

interface SidebarProps {
  activeTab: 'runner' | 'weekly';
  setActiveTab: (tab: 'runner' | 'weekly') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-10 transition-all duration-300 shadow-sm">
      <div className="p-6 flex items-center justify-center md:justify-start gap-4 border-b border-slate-100 h-24">
        <div className="md:hidden w-8 h-8 bg-[#1040D3] rounded flex items-center justify-center text-white font-black italic text-sm">N</div>
        <div className="hidden md:block w-full">
           <img src="logo.png" alt="NID Running" className="h-auto w-24 object-contain" />
        </div>
      </div>

      <nav className="flex-1 py-6 space-y-2 px-3">
        <button
          onClick={() => setActiveTab('runner')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            activeTab === 'runner'
              ? 'bg-[#1040D3]/5 text-[#1040D3] border border-[#1040D3]/20 font-semibold'
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <UserPlus size={20} />
          <span className="hidden md:block">訂單與分析</span>
        </button>

        <button
          onClick={() => setActiveTab('weekly')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            activeTab === 'weekly'
              ? 'bg-[#1040D3]/5 text-[#1040D3] border border-[#1040D3]/20 font-semibold'
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <BarChart2 size={20} />
          <span className="hidden md:block">週報與洞察</span>
        </button>
      </nav>

      <div className="p-6 border-t border-slate-100 text-xs text-slate-400 hidden md:block">
        <p className="font-medium text-slate-500">Freedom in Motion</p>
        <p className="mt-1">NID Running © 2024</p>
      </div>
    </div>
  );
};

export default Sidebar;