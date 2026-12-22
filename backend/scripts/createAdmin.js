// Creates (or updates) an admin account in the database.
// Run from the backend folder:  npm run create-admin
// It asks for the database connection string and the admin's details.
// Passwords are hidden while you type.
const readline = require('readline');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('../models/User');

// One shared prompt; while `muted` is true, typed characters are not shown.
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
let muted = false;
const write = rl._writeToOutput.bind(rl);
rl._writeToOutput = text => { if (!muted) write(text); };

// Queue typed lines so none are lost between questions.
const lines = [];
let waiting = null;
rl.on('line', line => { if (waiting) { const w = waiting; waiting = null; w(line); } else lines.push(line); });
rl.on('close', () => { if (waiting) waiting(''); });

function ask(question, hidden = false) {
  rl.output.write(question);
  muted = hidden;
  return new Promise(resolve => {
    const done = answer => {
      if (hidden) rl.output.write('\n');
      muted = false;
      resolve(answer.trim());
    };
    if (lines.length) done(lines.shift()); else waiting = done;
  });
}

(async () => {
  console.log('Create an admin account\n');

  let uri = await ask(`Database connection string (press Enter to use MONGO_URI from .env): `, true);
  if (!uri) uri = process.env.MONGO_URI;
  if (!uri) throw new Error('No connection string given and no MONGO_URI in .env');

  const fullName = (await ask('Admin full name: ')) || 'Admin';
  const email = (await ask('Admin email: ')).toLowerCase();
  if (!email.includes('@')) throw new Error('Please enter a valid email');

  const password = await ask('Admin password (min 6 characters): ', true);
  if (password.length < 6) throw new Error('Password must be at least 6 characters');
  const again = await ask('Type the password again: ', true);
  if (again !== password) throw new Error('Passwords do not match');
  rl.close();

  await mongoose.connect(uri);
  const year = new Date().getFullYear();
  const hash = await bcrypt.hash(password, 10);

  const admin = await User.findOneAndUpdate(
    { email },
    {
      $set: { fullName, email, password: hash, role: 'admin', isApproved: true },
      // Required by the User model; not used for admins.
      $setOnInsert: { contactNumber: `admin-${email}`, batchFrom: year, batchTo: year, branch: 'Administration' }
    },
    { upsert: true, new: true, runValidators: true }
  );

  console.log(`\nDone. Admin account ready: ${admin.email} (database: ${mongoose.connection.name})`);
  await mongoose.disconnect();
})().catch(async err => {
  rl.close();
  console.error('\nError:', err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
