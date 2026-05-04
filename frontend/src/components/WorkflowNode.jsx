import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Play, Webhook, Globe, HelpCircle, Clock, Mail, Database, Settings, Loader2, Check, X } from 'lucide-react';
import { useWorkflow } from '../context/WorkflowContext';

const WorkflowNode = ({ data, type, selected, id }) => {
  const { executingNodeId } = useWorkflow();
  const isExecuting = executingNodeId === id;
  const status = data.status;

  const getColor = () => {
    switch (type) {
      case 'trigger': return 'bg-primary';
      case 'action': return 'bg-blue-500';
      case 'condition': return 'bg-amber-600';
      case 'delay': return 'bg-emerald-500';
      default: return 'bg-slate-400';
    }
  };

  const getIcon = () => {
    const props = { size: 14 };
    switch (type) {
      case 'trigger': return <Play {...props} />;
      case 'webhook': return <Webhook {...props} />;
      case 'action': return <Globe {...props} />;
      case 'condition': return <HelpCircle {...props} />;
      case 'delay': return <Clock {...props} />;
      case 'email': return <Mail {...props} />;
      case 'database': return <Database {...props} />;
      default: return null;
    }
  };

  return (
    <div className={`relative transition-all duration-300 ${selected ? 'z-50' : 'z-0'}`}>
      {type !== 'trigger' && (
        <Handle
          type="target"
          position={Position.Left}
          className="!w-2 !h-2 !bg-primary !border-2 !border-white"
        />
      )}
      
      <div className={`bg-white rounded-xl shadow-lg min-w-[180px] border-t-4 ${getColor().replace('bg-', 'border-')} overflow-hidden
        ${selected ? 'ring-2 ring-primary ring-offset-2' : 'border border-slate-200'}
        ${isExecuting ? 'node-executing' : ''}
      `}>
        <div className="flex items-center justify-between px-3 py-2 border-b border-slate-50 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className={`${getColor()} text-white p-1 rounded-md`}>
              {getIcon()}
            </div>
            <span className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">{type}</span>
          </div>
          <button className="text-slate-300 hover:text-slate-500 transition-colors">
            <Settings size={14} />
          </button>
        </div>

        <div className="px-4 py-3">
          <h4 className="text-xs font-bold text-slate-700 truncate">{data.label}</h4>
          {data.status && (
            <p className="text-[9px] mt-2 font-medium text-slate-400">Check: {data.status}</p>
          )}
        </div>

        {status && (
          <div className={`px-4 py-1.5 flex items-center gap-2 border-t border-slate-50 ${
            status === 'success' ? 'bg-emerald-50' : status === 'error' ? 'bg-rose-50' : 'bg-blue-50'
          }`}>
            {status === 'running' ? <Loader2 size={10} className="animate-spin text-blue-500" /> : 
             status === 'success' ? <Check size={10} className="text-emerald-600" /> : <X size={10} className="text-rose-600" />}
            <span className={`text-[9px] font-bold uppercase tracking-tighter ${
              status === 'success' ? 'text-emerald-600' : status === 'error' ? 'text-rose-600' : 'text-blue-600'
            }`}>
              {status}
            </span>
          </div>
        )}
      </div>

      {type === 'condition' ? (
        <>
          <Handle type="source" position={Position.Right} id="true" className="!top-1/3 !bg-emerald-500 !border-2 !border-white" />
          <Handle type="source" position={Position.Right} id="false" className="!top-2/3 !bg-rose-500 !border-2 !border-white" />
        </>
      ) : (
        <Handle
          type="source"
          position={Position.Right}
          className="!w-2 !h-2 !bg-primary !border-2 !border-white"
        />
      )}
    </div>
  );
};

export default memo(WorkflowNode);
