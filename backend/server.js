const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
app.set('trust proxy', 1); // Render's proxy: so req.ip is the visitor's address

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Friendly page for people who open the backend link in a browser
const WEBSITE_URL = process.env.FRONTEND_URL ||
  (process.env.RENDER ? 'https://smart-alumni-frontend.onrender.com' : 'http://localhost:3000');
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sipna Alumni Portal API</title>
<style>
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
         font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: #f4f6fb; color: #1f2937; }
  .card { background: #fff; padding: 40px 48px; border-radius: 16px; box-shadow: 0 8px 30px rgba(26,60,107,.12);
          text-align: center; max-width: 440px; margin: 16px; }
  h1 { color: #1a3c6b; font-size: 1.5rem; margin: 0 0 8px; }
  .ok { display: inline-block; background: #e7f6ec; color: #198754; font-weight: 600; font-size: .85rem;
        padding: 4px 12px; border-radius: 999px; margin-bottom: 16px; }
  p { color: #4b5563; line-height: 1.5; margin: 0 0 24px; }
  a { display: inline-block; background: #1a3c6b; color: #fff; text-decoration: none; font-weight: 600;
      padding: 12px 24px; border-radius: 8px; }
  a:hover { background: #142f55; }
</style></head><body><div class="card">
  <span class="ok">&#9679; API is running</span>
  <h1>Sipna Alumni Portal API</h1>
  <p>This address is the data server behind the alumni portal. It has no pages of its own.</p>
  <a href="${WEBSITE_URL}">Open the website &rarr;</a>
</div></body></html>`);
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/alumni', require('./routes/alumni'));
app.use('/api/students', require('./routes/students'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/events', require('./routes/events'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .then(() => require('./utils/ensureAdmin')())
  .catch(err => console.log('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
