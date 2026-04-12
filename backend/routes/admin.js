const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Post = require('../models/Post');
const Event = require('../models/Event');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Admin Dashboard Stats
router.get('/dashboard-stats', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const totalAlumni = await User.countDocuments({ role: 'alumni' });
    const approvedAlumni = await User.countDocuments({ role: 'alumni', isApproved: true });
    const pendingAlumni = await User.countDocuments({ role: 'alumni', isApproved: false });
    const totalStudents = await User.countDocuments({ role: 'student' });
    const approvedStudents = await User.countDocuments({ role: 'student', isApproved: true });
    const pendingStudents = await User.countDocuments({ role: 'student', isApproved: false });
    const totalPosts = await Post.countDocuments();
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({ date: { $gte: new Date() } });

    res.json({
      totalAlumni, approvedAlumni, pendingAlumni,
      totalStudents, approvedStudents, pendingStudents,
      totalPosts, totalEvents, upcomingEvents
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all alumni
router.get('/alumni', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const alumni = await User.find({ role: 'alumni' }).select('-password').sort({ createdAt: -1 });
    res.json(alumni);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pending alumni
router.get('/alumni/pending', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const alumni = await User.find({ role: 'alumni', isApproved: false }).select('-password');
    res.json(alumni);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Approve alumni
router.put('/alumni/:id/approve', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true }).select('-password');
    res.json({ message: 'Alumni approved', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Reject/Delete alumni
router.delete('/alumni/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Alumni deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all students
router.get('/students', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pending students
router.get('/students/pending', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const students = await User.find({ role: 'student', isApproved: false }).select('-password');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Approve student
router.put('/students/:id/approve', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true }).select('-password');
    res.json({ message: 'Student approved', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete student
router.delete('/students/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile with posts (for admin viewing)
router.get('/user/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    const posts = await Post.find({ author: req.params.id }).populate('author', 'fullName profilePhoto role').sort({ createdAt: -1 });
    res.json({ user, posts });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Seed admin (run once)
router.post('/seed', async (req, res) => {
  try {
    const existing = await User.findOne({ role: 'admin' });
    if (existing) return res.status(400).json({ message: 'Admin already exists' });

    const hashedPassword = await bcrypt.hash('admin@123', 10);
    const admin = new User({
      fullName: 'Admin',
      contactNumber: '0000000000',
      batchFrom: 2000,
      batchTo: 2004,
      branch: 'Administration',
      email: 'admin@sipna.edu',
      password: hashedPassword,
      role: 'admin',
      isApproved: true,
      college: 'Sipna College of Engineering and Technology, Amravati'
    });
    await admin.save();
    res.json({ message: 'Admin created: admin@sipna.edu / admin@123' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
