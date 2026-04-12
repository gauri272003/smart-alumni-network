const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  contactNumber: { type: String, required: true, unique: true },
  batchFrom: { type: Number, required: true },
  batchTo: { type: Number, required: true },
  branch: { type: String, required: true },
  currentWorkingProfile: { type: String, default: '' },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  profilePhoto: { type: String, default: '' },
  college: { type: String, default: 'Sipna College of Engineering and Technology, Amravati' },
  role: { type: String, enum: ['alumni', 'student', 'admin'], required: true },
  isApproved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
