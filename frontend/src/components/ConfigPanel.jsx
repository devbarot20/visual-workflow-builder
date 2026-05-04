import React, { useEffect, useState } from 'react';
import { X, Globe, Plus, Trash2 } from 'lucide-react';

const ConfigPanel = ({ node, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({});
  const [headers, setHeaders] = useState([{ key: 'Content-Type', value: 'application/json' }, { key: 'Authorization', value: 'Bearer {{token}}' }]);

  useEffect(() => {
    if (node) {
      setFormData(node.data || {});
    }
  }, [node]);

  if (!node) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onUpdate(node.id, { ...formData, headers });
  };

  return (
    <div className="w-[450px] bg-white border-l border-slate-200 flex flex-col h-full animate-fade-in shadow-2xl relative z-[100]">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg text-slate-800">Configure {node.type.charAt(0).toUpperCase() + node.type.slice(1)}</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Node ID: {node.id}</p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {/* Method */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">HTTP Method</label>
          <select 
            name="method" 
            value={formData.method || 'POST'} 
            onChange={handleChange}
            className="input-field appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat"
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
        </div>

        {/* URL */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">URL</label>
          <input
            type="text"
            name="url"
            placeholder="https://api.example.com/v1/user"
            value={formData.url || ''}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        {/* Headers */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Headers</label>
            <button className="text-[10px] font-bold text-primary hover:text-primary-dark uppercase tracking-widest flex items-center gap-1">
              <Plus size={12} /> Add Header
            </button>
          </div>
          <div className="space-y-2">
            {headers.map((h, i) => (
              <div key={i} className="flex gap-2">
                <input readOnly value={h.key} className="flex-1 input-field !bg-slate-50 !py-2 !text-xs font-medium" />
                <input readOnly value={h.value} className="flex-1 input-field !bg-slate-50 !py-2 !text-xs font-medium" />
                <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* JSON Body */}
        <div>
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">JSON Body</label>
          <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-emerald-400 overflow-hidden min-h-[150px]">
            <pre>
              {`{
  "email": "user@example.com",
  "auth_type": "oidc",
  "timestamp": "{{now}}"
}`}
            </pre>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-slate-100 flex items-center justify-end gap-3 bg-slate-50/50">
        <button onClick={onClose} className="px-6 py-2 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">
          Discard
        </button>
        <button onClick={handleSave} className="px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
          Apply Changes
        </button>
      </div>
    </div>
  );
};

export default ConfigPanel;
