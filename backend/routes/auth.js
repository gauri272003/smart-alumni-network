const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const upload = require('../middleware/upload');
const limiter = require('../utils/loginLimiter');

// Register Alumni
router.post('/register/alumni', upload.single('profilePhoto'), async (req, res) => {
  try {
    const { fullName, contactNumber, batchFrom, batchTo, branch, currentWorkingProfile, email, password, college } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { contactNumber }] });
    if (existingUser) return res.status(400).json({ message: 'Email or contact number already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const profilePhoto = await upload.saveFile(req.file);

    const user = new User({
      fullName, contactNumber, batchFrom, batchTo, branch,
      currentWorkingProfile, email, password: hashedPassword,
      profilePhoto, college: college || 'Sipna College of Engineering and Technology, Amravati',
      role: 'alumni', isApproved: false
    });

    await user.save();
    res.status(201).json({ message: 'Alumni registered successfully. Awaiting admin approval.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Register Student
router.post('/register/student', upload.single('profilePhoto'), async (req, res) => {
  try {
    const { fullName, contactNumber, batchFrom, batchTo, branch, currentWorkingProfile, email, password, college } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { contactNumber }] });
    if (existingUser) return res.status(400).json({ message: 'Email or contact number already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const profilePhoto = await upload.saveFile(req.file);

    const user = new User({
      fullName, contactNumber, batchFrom, batchTo, branch,
      currentWorkingProfile, email, password: hashedPassword,
      profilePhoto, college: college || 'Sipna College of Engineering and Technology, Amravati',
      role: 'student', isApproved: false
    });

    await user.save();
    res.status(201).json({ message: 'Student registered successfully. Awaiting admin approval.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string' || typeof role !== 'string') {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const locked = limiter.lockedMessage(req, email);
    if (locked) return res.status(429).json({ message: locked });

    const user = await User.findOne({ email, role });
    if (!user) return res.status(400).json({ message: limiter.recordFailure(req, email, 'Invalid credentials') });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: limiter.recordFailure(req, email, 'Invalid credentials') });
    limiter.recordSuccess(req, email);

    if (role !== 'admin' && !user.isApproved) {
      return res.status(403).json({ message: 'Your account is pending admin approval' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profilePhoto: user.profilePhoto,
        branch: user.branch,
        batchFrom: user.batchFrom,
        batchTo: user.batchTo,
        isApproved: user.isApproved
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin Login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Invalid admin credentials' });
    }
    const locked = limiter.lockedMessage(req, email);
    if (locked) return res.status(429).json({ message: locked });
    const user = await User.findOne({ email, role: 'admin' });
    if (!user) return res.status(400).json({ message: limiter.recordFailure(req, email, 'Invalid admin credentials') });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: limiter.recordFailure(req, email, 'Invalid admin credentials') });
    limiter.recordSuccess(req, email);

    const token = jwt.sign({ id: user._id, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: 'admin',
        profilePhoto: user.profilePhoto,
        isApproved: true
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
