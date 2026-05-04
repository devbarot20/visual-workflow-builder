import React, { useState } from 'react';
import { Save, Play, Cloud, ChevronDown, Bell, User, Layout, Terminal, Settings as SettingsIcon } from 'lucide-react';
import { useWorkflow } from '../context/WorkflowContext';

const Header = () => {
  const { 
    saveWorkflow, 
    getWorkflows, 
    loadWorkflow, 
    executeWorkflow,
    workflowName, 
    isLoading,
    isExecuting,
    setShowLogs
  } = useWorkflow();
  
  const [activeTab, setActiveTab] = useState('Editor');
  const tabs = ['Editor', 'Executions', 'Settings'];

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Layout size={18} className="text-white fill-current" />
          </div>
          <span className="font-bold text-xl text-slate-900 tracking-tight">WorkflowBuilder</span>
        </div>

        <nav className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-5 text-sm font-semibold transition-all relative ${
                activeTab === tab ? 'text-primary' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-slate-400 mr-4">
          <Cloud size={18} />
          <span className="text-xs font-medium">Auto-saved</span>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={saveWorkflow}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-lg transition-all flex items-center gap-2"
          >
            {isLoading ? <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-600 animate-spin rounded-full" /> : <Save size={16} />}
            Save
          </button>
          <button 
            onClick={executeWorkflow}
            disabled={isExecuting}
            className="px-6 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary-dark transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            {isExecuting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white animate-spin rounded-full" /> : <Play size={16} className="fill-current" />}
            Run
          </button>
        </div>

        <div className="w-[1px] h-8 bg-slate-200 mx-2" />

        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <Bell size={20} />
          </button>
          <div className="w-8 h-8 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
