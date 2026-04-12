const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const { authMiddleware, approvedMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all posts (alumni + admin can see all; students can see all but cannot create)
router.get('/', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const { filter } = req.query; // 'own' or 'all'
    let query = {};
    if (filter === 'own') query.author = req.user._id;

    const posts = await Post.find(query)
      .populate('author', 'fullName profilePhoto role branch batchFrom batchTo')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create post (only alumni and admin)
router.post('/', authMiddleware, approvedMiddleware, upload.single('image'), async (req, res) => {
  try {
    if (req.user.role === 'student') {
      return res.status(403).json({ message: 'Students cannot create posts' });
    }
    const { title, description, category } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const post = new Post({
      author: req.user._id,
      title, description, category, image
    });

    await post.save();
    const populated = await Post.findById(post._id).populate('author', 'fullName profilePhoto role branch batchFrom batchTo');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update post
router.put('/:id', authMiddleware, approvedMiddleware, upload.single('image'), async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, description, category } = req.body;
    post.title = title || post.title;
    post.description = description || post.description;
    post.category = category || post.category;
    if (req.file) post.image = `/uploads/${req.file.filename}`;
    post.updatedAt = new Date();
    await post.save();

    const populated = await Post.findById(post._id).populate('author', 'fullName profilePhoto role branch batchFrom batchTo');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete post
router.delete('/:id', authMiddleware, approvedMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
