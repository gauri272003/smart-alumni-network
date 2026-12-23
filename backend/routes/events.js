const express = require('express');
const router = express.Router();
const sendError = require('../utils/sendError');
const Event = require('../models/Event');
const { authMiddleware, adminMiddleware, approvedMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all events (public)
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    sendError(res, err);
  }
});

// Get upcoming events (public)
router.get('/upcoming', async (req, res) => {
  try {
    const events = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 }).limit(5);
    res.json(events);
  } catch (err) {
    sendError(res, err);
  }
});

// Admin: Create event
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { title, description, date, time, venue } = req.body;
    const image = await upload.saveFile(req.file);

    const event = new Event({
      title, description, date, time, venue, image,
      createdBy: req.user._id
    });

    await event.save();
    res.status(201).json(event);
  } catch (err) {
    sendError(res, err);
  }
});

// Admin: Update event
router.put('/:id', authMiddleware, adminMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { title, description, date, time, venue } = req.body;
    const updateData = { title, description, date, time, venue };
    if (req.file) updateData.image = await upload.saveFile(req.file);

    const event = await Event.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    sendError(res, err);
  }
});

// Admin: Delete event
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted' });
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
