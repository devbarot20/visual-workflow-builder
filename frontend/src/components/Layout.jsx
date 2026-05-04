import React from 'react';
import Sidebar from './Sidebar';
import Canvas from './Canvas';
import Header from './Header';
import ExecutionLogs from './ExecutionLogs';
import { useWorkflow } from '../context/WorkflowContext';

const Layout = () => {
  const { showLogs, setShowLogs } = useWorkflow();

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 text-slate-900 overflow-hidden font-sans">
      <Header />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />
        <main className="flex-1 relative overflow-hidden flex flex-col">
          <div className="flex-1 relative overflow-hidden">
            <Canvas />
          </div>
          {showLogs && (
            <div className="absolute bottom-0 left-0 right-0 z-[60]">
              <ExecutionLogs onClose={() => setShowLogs(false)} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Layout;
