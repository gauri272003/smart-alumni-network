const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Post = require('../models/Post');
const { authMiddleware, approvedMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get own profile
router.get('/profile', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile
router.put('/profile', authMiddleware, approvedMiddleware, upload.single('profilePhoto'), async (req, res) => {
  try {
    const { fullName, contactNumber, branch, currentWorkingProfile, college, batchFrom, batchTo } = req.body;
    const updateData = { fullName, contactNumber, branch, currentWorkingProfile, college, batchFrom, batchTo };
    if (req.file) updateData.profilePhoto = await upload.saveFile(req.file);

    const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Change password
router.put('/change-password', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Current password incorrect' });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Search alumni and students
router.get('/search', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const { query, batch } = req.query;
    let searchQuery = { role: { $in: ['alumni', 'student'] }, isApproved: true };

    if (query) {
      const safe = String(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      searchQuery.fullName = { $regex: safe, $options: 'i' };
    }
    if (batch) {
      const year = parseInt(batch);
      searchQuery.$or = [{ batchFrom: year }, { batchTo: year }];
    }

    const users = await User.find(searchQuery).select('-password').limit(50);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user by ID with posts
router.get('/user/:id', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    const posts = await Post.find({ author: req.params.id }).populate('author', 'fullName profilePhoto role').sort({ createdAt: -1 });
    res.json({ user, posts });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Dashboard stats (reuse alumni stats)
router.get('/dashboard-stats', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const totalAlumni = await User.countDocuments({ role: 'alumni', isApproved: true });
    const totalStudents = await User.countDocuments({ role: 'student', isApproved: true });
    const totalPosts = await Post.countDocuments();
    const Event = require('../models/Event');
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({ date: { $gte: new Date() } });
    res.json({ totalAlumni, totalStudents, totalPosts, totalEvents, upcomingEvents });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
