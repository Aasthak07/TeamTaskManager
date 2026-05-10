const express = require('express');
const Project = require('../models/Project');
const { auth, isAdmin } = require('../middleware/auth');

const router = new express.Router();

// Get all projects (Admins see all their created projects, Members see projects they are added to)
router.get('/', auth, async (req, res) => {
  try {
    let projects;
    if (req.user.role === 'Admin') {
      projects = await Project.find({ owner: req.user._id }).populate('members', 'name email');
    } else {
      projects = await Project.find({ members: req.user._id }).populate('owner', 'name email');
    }
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new project (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { name, description, members } = req.body;
    const project = new Project({
      name,
      description,
      owner: req.user._id,
      members: members || []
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
      .populate('owner', 'name email')
      .populate('members', 'name email');
    
    if (!project) return res.status(404).json({ error: 'Project not found' });
    
    // Check access
    if (req.user.role === 'Admin' && project.owner._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Access denied' });
    }
    if (req.user.role === 'Member' && !project.members.some(m => m._id.toString() === req.user._id.toString())) {
        return res.status(403).json({ error: 'Access denied' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add member to project (Admin only)
router.patch('/:id/members', auth, isAdmin, async (req, res) => {
  try {
    const { memberId } = req.body;
    const project = await Project.findOne({ _id: req.params.id, owner: req.user._id });
    if (!project) return res.status(404).json({ error: 'Project not found' });

    if (!project.members.includes(memberId)) {
      project.members.push(memberId);
      await project.save();
    }
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
