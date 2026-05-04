import React, { useRef, useEffect } from 'react';
import { Terminal, Trash2, X, ChevronRight, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useWorkflow } from '../context/WorkflowContext';

const ExecutionLogs = ({ onClose }) => {
  const { logs, isExecuting } = useWorkflow();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [logs]);

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle2 size={14} className="text-emerald-500" />;
      case 'error': return <AlertCircle size={14} className="text-rose-500" />;
      case 'warning': return <AlertCircle size={14} className="text-amber-500" />;
      default: return <Info size={14} className="text-blue-500" />;
    }
  };

  return (
    <div className="h-64 border-t border-brand-border bg-brand-dark/95 backdrop-blur-xl flex flex-col animate-fade-in z-40">
      <div className="px-6 py-3 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-white/5 rounded-lg text-white/60">
            <Terminal size={16} />
          </div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Execution Logs</h3>
          {isExecuting && (
            <div className="flex items-center gap-2 px-2 py-0.5 bg-brand-emerald/10 rounded-full">
              <div className="w-1.5 h-1.5 bg-brand-emerald rounded-full animate-ping" />
              <span className="text-[10px] font-bold text-brand-emerald uppercase">Running</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/5 rounded-lg text-white/30 hover:text-white transition-colors">
            <Trash2 size={16} />
          </button>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-lg text-white/30 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-[11px] space-y-1 custom-scrollbar"
      >
        {logs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-20 gap-2">
            <Terminal size={32} />
            <p>No execution logs yet. Run a workflow to see results.</p>
          </div>
        ) : (
          logs.map((log) => (
            <div 
              key={log.id} 
              className="flex items-start gap-3 py-1.5 px-3 rounded-lg hover:bg-white/[0.02] transition-colors animate-fade-in border border-transparent hover:border-white/5"
            >
              <span className="text-white/20 shrink-0 select-none">[{log.timestamp}]</span>
              <div className="mt-0.5 shrink-0">{getIcon(log.type)}</div>
              <p className={`flex-1 ${
                log.type === 'error' ? 'text-rose-400' : 
                log.type === 'success' ? 'text-emerald-400' : 
                log.type === 'warning' ? 'text-amber-400' : 
                'text-white/70'
              }`}>
                {log.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ExecutionLogs;
