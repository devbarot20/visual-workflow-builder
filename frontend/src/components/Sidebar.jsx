import React from 'react';
import { Play, Webhook, Globe, HelpCircle, Clock, Mail, Database, Plus, Search } from 'lucide-react';

const Sidebar = () => {
  const nodeTypes = [
    { id: 'trigger', name: 'START', icon: <Play size={14} />, color: 'text-primary' },
    { id: 'webhook', name: 'WEBHOOK', icon: <Webhook size={14} />, color: 'text-slate-500' },
    { id: 'action', name: 'API REQUEST', icon: <Globe size={14} />, color: 'text-slate-500' },
    { id: 'condition', name: 'CONDITION', icon: <HelpCircle size={14} />, color: 'text-slate-500' },
    { id: 'delay', name: 'DELAY', icon: <Clock size={14} />, color: 'text-slate-500' },
    { id: 'email', name: 'SEND EMAIL', icon: <Mail size={14} />, color: 'text-slate-500' },
    { id: 'database', name: 'DATABASE', icon: <Database size={14} />, color: 'text-slate-500' },
  ];

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-full">
      <div className="p-6">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Nodes</h3>
        
        <div className="grid gap-2">
          {nodeTypes.map((node) => (
            <div
              key={node.id}
              draggable
              onDragStart={(event) => onDragStart(event, node.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border border-transparent hover:border-slate-100 hover:bg-slate-50 cursor-grab active:cursor-grabbing transition-all group ${
                node.id === 'trigger' ? 'bg-primary/5 border-primary/20 !text-primary' : 'text-slate-600'
              }`}
            >
              <div className={`${node.id === 'trigger' ? 'text-primary' : 'text-slate-400 group-hover:text-slate-600'}`}>
                {node.icon}
              </div>
              <span className="text-[11px] font-bold tracking-wider">{node.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto p-6">
        <button className="w-full py-3 rounded-lg border-2 border-dashed border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
          <Plus size={14} />
          Add Custom Node
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
