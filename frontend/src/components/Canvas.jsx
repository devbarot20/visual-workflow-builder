import React, { useState, useCallback, useRef } from 'react';
import {
  ReactFlow,
  addEdge,
  Background,
  Controls,
  applyNodeChanges,
  applyEdgeChanges,
  ReactFlowProvider,
  useReactFlow,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import WorkflowNode from './WorkflowNode';
import ConfigPanel from './ConfigPanel';
import { useWorkflow } from '../context/WorkflowContext';

const nodeTypes = {
  trigger: WorkflowNode,
  webhook: WorkflowNode,
  action: WorkflowNode,
  condition: WorkflowNode,
  delay: WorkflowNode,
  email: WorkflowNode,
  database: WorkflowNode,
};

const defaultEdgeOptions = {
  type: 'smoothstep',
  animated: true,
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: '#8b5cf6',
  },
  style: {
    strokeWidth: 2,
    stroke: '#8b5cf6',
    opacity: 0.5,
  },
};

const getId = () => `node_${Date.now()}`;

const FlowCanvas = () => {
  const reactFlowWrapper = useRef(null);
  const { nodes, setNodes, edges, setEdges } = useWorkflow();
  const [selectedNode, setSelectedNode] = useState(null);
  const { screenToFlowPosition } = useReactFlow();

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes]
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges]
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const isValidConnection = useCallback(
    (connection) => {
      if (connection.source === connection.target) return false;
      return true;
    },
    []
  );

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: { label: `${type.toUpperCase()} Node` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...newData } };
        }
        return node;
      })
    );
    setSelectedNode(null);
  }, [setNodes]);

  return (
    <div className="w-full h-full flex overflow-hidden">
      <div className="flex-1 canvas-grid relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          onPaneClick={() => setSelectedNode(null)}
          isValidConnection={isValidConnection}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          fitView
          snapToGrid
          snapGrid={[10, 10]}
        >
          <Background variant="dots" color="#cbd5e1" gap={20} size={1} />
          <Controls 
            position="bottom-right" 
            showInteractive={false}
            className="!bg-white !border-slate-200 !shadow-lg !rounded-xl overflow-hidden"
          />
        </ReactFlow>

        <div className="absolute bottom-6 left-6 flex items-center gap-2 p-1 bg-white rounded-xl shadow-lg border border-slate-100">
           <button className="p-2 hover:bg-slate-50 text-slate-400 rounded-lg">+</button>
           <div className="w-[1px] h-4 bg-slate-100 mx-1" />
           <span className="text-[10px] font-bold text-slate-600 px-2">100%</span>
           <div className="w-[1px] h-4 bg-slate-100 mx-1" />
           <button className="p-2 hover:bg-slate-50 text-slate-400 rounded-lg">-</button>
        </div>
      </div>

      {selectedNode && (
        <ConfigPanel 
          node={selectedNode} 
          onClose={() => setSelectedNode(null)} 
          onUpdate={updateNodeData}
        />
      )}
    </div>
  );
};

const Canvas = () => (
  <ReactFlowProvider>
    <FlowCanvas />
  </ReactFlowProvider>
);

export default Canvas;
