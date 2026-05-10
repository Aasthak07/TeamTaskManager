const express = require('express');
const Task = require('../models/Task');
const Project = require('../models/Project');
const { auth, isAdmin } = require('../middleware/auth');

const router = new express.Router();

// Get tasks for a project
router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).json({ error: 'Project not found' });

    // Access check
    if (req.user.role === 'Admin' && project.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Access denied' });
    }
    if (req.user.role === 'Member' && !project.members.includes(req.user._id)) {
        return res.status(403).json({ error: 'Access denied' });
    }

    const tasks = await Task.find({ project: req.params.projectId }).populate('assignedTo', 'name email');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a task (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { title, description, project, assignedTo, dueDate } = req.body;
    
    const proj = await Project.findOne({ _id: project, owner: req.user._id });
    if (!proj) return res.status(404).json({ error: 'Project not found or access denied' });

    const task = new Task({ title, description, project, assignedTo, dueDate });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update task status (Assigned Member or Admin)
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id).populate('project');
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // If Admin, must be project owner
    if (req.user.role === 'Admin' && task.project.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Access denied' });
    }
    // If Member, must be assigned to this task
    if (req.user.role === 'Member' && (!task.assignedTo || task.assignedTo.toString() !== req.user._id.toString())) {
        return res.status(403).json({ error: 'Access denied' });
    }

    task.status = status;
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
