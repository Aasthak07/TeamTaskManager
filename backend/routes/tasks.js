const express = require('express');
const multer = require('multer');
const path = require('path');
const Task = require('../models/Task');
const Project = require('../models/Project');
const { auth, isAdmin } = require('../middleware/auth');

const router = new express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Get tasks for a project
router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).json({ error: 'Project not found' });

    // Access check
    if (req.user.isAdmin && project.createdBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Access denied' });
    }
    if (!req.user.isAdmin && !project.users.includes(req.user._id)) {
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
    const { title, description, project, assignedTo, dueDate, priority } = req.body;
    
    const proj = await Project.findOne({ _id: project, createdBy: req.user._id });
    if (!proj) return res.status(404).json({ error: 'Project not found or access denied' });

    const task = new Task({ 
      title, 
      description, 
      project, 
      assignedTo, 
      assignedBy: req.user._id,
      dueDate,
      priority 
    });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update task status
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id).populate('project');
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (req.user.isAdmin && task.project.createdBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Access denied' });
    }
    if (!req.user.isAdmin) {
        const isAssigned = task.assignedTo && task.assignedTo.toString() === req.user._id.toString();
        const isInProject = task.project && task.project.users && task.project.users.includes(req.user._id);
        if (!isAssigned && !isInProject) {
            return res.status(403).json({ error: 'Access denied' });
        }
    }

    task.status = status;
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Upload submission file
router.post('/:id/upload', auth, upload.single('file'), async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (!req.user.isAdmin) {
        const isAssigned = task.assignedTo && task.assignedTo.toString() === req.user._id.toString();
        const project = await Project.findById(task.project);
        const isInProject = project && project.users && project.users.includes(req.user._id);
        if (!isAssigned && !isInProject) {
            return res.status(403).json({ error: 'Access denied' });
        }
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    task.submissionFile = req.file.filename;
    task.status = 'Completed'; // Auto-complete task on upload
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
