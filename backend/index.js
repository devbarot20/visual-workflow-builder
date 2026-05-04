require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Workflow = require('./models/Workflow');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/visual-workflow';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes

// Save a workflow
app.post('/api/workflows', async (req, res) => {
  try {
    const { name, nodes, edges } = req.body;
    const workflow = new Workflow({ name, nodes, edges });
    await workflow.save();
    res.status(201).json(workflow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a workflow (optional, for existing ones)
app.put('/api/workflows/:id', async (req, res) => {
    try {
      const { name, nodes, edges } = req.body;
      const workflow = await Workflow.findByIdAndUpdate(
        req.params.id,
        { name, nodes, edges, updatedAt: Date.now() },
        { new: true }
      );
      res.json(workflow);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

// Get all workflows
app.get('/api/workflows', async (req, res) => {
  try {
    const workflows = await Workflow.find().sort({ updatedAt: -1 });
    res.json(workflows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single workflow
app.get('/api/workflows/:id', async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);
    if (!workflow) return res.status(404).json({ error: 'Workflow not found' });
    res.json(workflow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
