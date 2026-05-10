const express = require('express');
const Task = require('../models/Task');
const Project = require('../models/Project');
const { auth } = require('../middleware/auth');

const router = new express.Router();

// Get dashboard stats
router.get('/', auth, async (req, res) => {
  try {
    let taskFilter = {};
    if (req.user.role === 'Admin') {
      const projects = await Project.find({ owner: req.user._id });
      const projectIds = projects.map(p => p._id);
      taskFilter = { project: { $in: projectIds } };
    } else {
      taskFilter = { assignedTo: req.user._id };
    }

    const tasks = await Task.find(taskFilter);
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    
    const now = new Date();
    const overdue = tasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < now).length;

    res.json({
      total,
      completed,
      pending,
      inProgress,
      overdue,
      recentTasks: tasks.slice(-5) // Basic recent tasks
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
