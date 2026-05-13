const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = new express.Router();

router.post('/signup', async (req, res) => {
  try {
    const { name, password } = req.body;
    const email = req.body.email.toLowerCase().trim();
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Check for secret admin key
    let isAdmin = false;
    if (req.body.adminKey && req.body.adminKey === process.env.ADMIN_SECRET_KEY) {
      isAdmin = true;
    }

    const user = new User({ name, email, password: hashedPassword, isAdmin });
    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { password } = req.body;
    const email = req.body.email.toLowerCase().trim();
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid login credentials' });

    if (user.isAdmin) {
      return res.status(403).json({ error: 'Please use the Admin login page' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid login credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({ user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/admin/login', async (req, res) => {
  try {
    const { password } = req.body;
    const email = req.body.email.toLowerCase().trim();
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid login credentials' });

    if (!user.isAdmin) {
      return res.status(403).json({ error: 'Access denied. Admin role required.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid login credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({ user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
