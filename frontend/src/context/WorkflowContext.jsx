import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import axios from 'axios';

const WorkflowContext = createContext();

export const useWorkflow = () => useContext(WorkflowContext);

export const WorkflowProvider = ({ children }) => {
  const [nodes, setNodes] = useState([
    {
      id: '1',
      type: 'trigger',
      position: { x: 250, y: 150 },
      data: { label: 'Form Submitted', event: 'form_submit' },
    },
  ]);
  const [edges, setEdges] = useState([]);
  const [workflowName, setWorkflowName] = useState('Marketing Automation');
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [executingNodeId, setExecutingNodeId] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const addLog = (message, type = 'info') => {
    setLogs((prev) => [{
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    }, ...prev]);
  };

  const updateNodeStatus = (nodeId, status) => {
    setNodes(nds => nds.map(n => n.id === nodeId ? { ...n, data: { ...n.data, status } } : n));
  };

  const saveWorkflow = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5001/api/workflows', {
        name: workflowName,
        nodes: nodes,
        edges: edges,
      });
      addLog(`Workflow "${workflowName}" saved.`, 'success');
      return response.data;
    } catch (error) {
      addLog('Failed to save workflow.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [workflowName, nodes, edges]);

  const loadWorkflow = useCallback(async (id) => {
    setIsLoading(true);
    try {
      const response = await axios.get(`http://localhost:5001/api/workflows/${id}`);
      const { nodes: loadedNodes, edges: loadedEdges, name } = response.data;
      setNodes(loadedNodes.map(n => ({ ...n, data: { ...n.data, status: null } })));
      setEdges(loadedEdges);
      setWorkflowName(name);
      addLog(`Workflow "${name}" loaded.`, 'success');
    } catch (error) {
      addLog('Failed to load workflow.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getWorkflows = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/workflows');
      return response.data;
    } catch (error) {
      return [];
    }
  }, []);

  const executeWorkflow = useCallback(async () => {
    setIsExecuting(true);
    setShowLogs(true);
    setLogs([]);
    setNodes(nds => nds.map(n => ({ ...n, data: { ...n.data, status: null } })));
    addLog('Starting workflow execution...', 'info');

    const triggerNode = nodes.find(n => n.type === 'trigger');
    if (!triggerNode) {
      addLog('No trigger node found!', 'error');
      setIsExecuting(false);
      return;
    }

    let context = { payload: { amount: 150, user: 'Dev Barot' } };

    const runNode = async (node) => {
      setExecutingNodeId(node.id);
      updateNodeStatus(node.id, 'running');
      addLog(`Executing: ${node.data.label}`, 'info');
      
      try {
        await new Promise(r => setTimeout(r, 1000)); // Visual pause

        switch (node.type) {
          case 'trigger':
            updateNodeStatus(node.id, 'success');
            break;

          case 'action':
            if (node.data.url) {
              const res = await fetch(node.data.url, {
                method: node.data.method || 'GET',
                headers: { 'Content-Type': 'application/json' }
              });
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              const result = await res.json();
              context = { ...context, lastResponse: result };
              updateNodeStatus(node.id, 'success');
              addLog(`API Success: ${node.data.url}`, 'success');
            } else {
              updateNodeStatus(node.id, 'warning');
              addLog('API URL missing', 'warning');
            }
            break;

          case 'condition':
            const expression = node.data.expression || 'true';
            let conditionResult = false;
            try {
              const func = new Function('payload', `return ${expression}`);
              conditionResult = func(context.payload);
            } catch (e) {
              updateNodeStatus(node.id, 'error');
              throw e;
            }
            
            updateNodeStatus(node.id, 'success');
            addLog(`Condition "${expression}" evaluated to ${conditionResult}`, 'info');
            
            const branchEdge = edges.find(e => e.source === node.id && e.sourceHandle === (conditionResult ? 'true' : 'false'));
            if (branchEdge) {
              const nextNode = nodes.find(n => n.id === branchEdge.target);
              if (nextNode) await runNode(nextNode);
            }
            return;

          case 'delay':
            const ms = parseInt(node.data.duration) || 1000;
            await new Promise(r => setTimeout(r, ms));
            updateNodeStatus(node.id, 'success');
            break;
        }

        if (node.type !== 'condition') {
          const edge = edges.find(e => e.source === node.id);
          if (edge) {
            const nextNode = nodes.find(n => n.id === edge.target);
            if (nextNode) await runNode(nextNode);
          }
        }

      } catch (err) {
        updateNodeStatus(node.id, 'error');
        addLog(`Error at ${node.data.label}: ${err.message}`, 'error');
      }
    };

    await runNode(triggerNode);
    setExecutingNodeId(null);
    setIsExecuting(false);
    addLog('Workflow finished.', 'info');
  }, [nodes, edges]);

  return (
    <WorkflowContext.Provider value={{ 
      nodes, setNodes,
      edges, setEdges,
      saveWorkflow, 
      loadWorkflow, 
      getWorkflows,
      executeWorkflow,
      logs, setLogs,
      isExecuting,
      executingNodeId,
      showLogs, setShowLogs,
      theme, toggleTheme,
      workflowName, 
      setWorkflowName,
      isLoading 
    }}>
      {children}
    </WorkflowContext.Provider>
  );
};
