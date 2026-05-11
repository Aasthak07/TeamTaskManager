const express = require('express');
const Task = require('../models/Task');
const Project = require('../models/Project');
const { auth } = require('../middleware/auth');

const router = new express.Router();

// Get dashboard stats
router.get('/', auth, async (req, res) => {
  try {
    let taskFilter = {};
    if (req.user.isAdmin) {
      const projects = await Project.find({ createdBy: req.user._id });
      const projectIds = projects.map(p => p._id);
      taskFilter = { project: { $in: projectIds } };
    } else {
      const projects = await Project.find({ users: req.user._id });
      const projectIds = projects.map(p => p._id);
      taskFilter = { 
        $or: [
          { project: { $in: projectIds } },
          { assignedTo: req.user._id }
        ]
      };
    }

    const tasks = await Task.find(taskFilter).populate('project');
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Todo').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    
    const now = new Date();
    const overdue = tasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < now).length;

    res.json({
      total,
      completed,
      pending,
      inProgress,
      overdue,
      recentTasks: tasks.slice(-5)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
