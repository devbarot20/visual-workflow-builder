import React from 'react';
import Layout from './components/Layout';
import { WorkflowProvider } from './context/WorkflowContext';

function App() {
  return (
    <WorkflowProvider>
      <Layout />
    </WorkflowProvider>
  );
}

export default App;
