const express = require('express');
const Project = require('../models/Project');
const { auth, isAdmin } = require('../middleware/auth');

const router = new express.Router();

// Get all projects
router.get('/', auth, async (req, res) => {
  try {
    let projects;
    if (req.user.isAdmin) {
      projects = await Project.find({ createdBy: req.user._id }).populate('users', 'name email');
    } else {
      projects = await Project.find({ users: req.user._id }).populate('createdBy', 'name email');
    }
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new project (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { title, description, users } = req.body;
    const project = new Project({
      title,
      description,
      createdBy: req.user._id,
      users: users || []
    });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get a single project
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('users', 'name email');
    
    if (!project) return res.status(404).json({ error: 'Project not found' });
    
    // Check access
    if (req.user.isAdmin && project.createdBy._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Access denied' });
    }
    if (!req.user.isAdmin && !project.users.some(u => u._id.toString() === req.user._id.toString())) {
        return res.status(403).json({ error: 'Access denied' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add user to project (Admin only)
router.patch('/:id/users', auth, isAdmin, async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findOne({ _id: req.params.id, createdBy: req.user._id });
    if (!project) return res.status(404).json({ error: 'Project not found' });

    if (!project.users.includes(userId)) {
      project.users.push(userId);
      await project.save();
    }
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
