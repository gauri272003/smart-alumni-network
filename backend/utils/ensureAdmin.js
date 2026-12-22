const bcrypt = require('bcryptjs');
const User = require('../models/User');

// If ADMIN_EMAIL and ADMIN_PASSWORD are set, make sure that admin account
// exists with that password. Runs every time the server starts, so changing
// ADMIN_PASSWORD (and restarting) also resets the admin's password.
async function ensureAdmin() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || !password) return;

  if (password.length < 6) {
    console.log('ADMIN_PASSWORD must be at least 6 characters; admin account not set up.');
    return;
  }

  const year = new Date().getFullYear();
  await User.findOneAndUpdate(
    { email },
    {
      $set: { email, password: await bcrypt.hash(password, 10), role: 'admin', isApproved: true },
      // Required by the User model; not used for admins.
      $setOnInsert: {
        fullName: process.env.ADMIN_NAME || 'Admin',
        contactNumber: `admin-${email}`,
        batchFrom: year,
        batchTo: year,
        branch: 'Administration'
      }
    },
    { upsert: true, runValidators: true }
  );
  console.log(`Admin account ready: ${email}`);
}

module.exports = ensureAdmin;
