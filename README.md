# Smart Alumni Network Portal

A web-based Alumni Network Portal designed to connect students and alumni of an institute. This platform helps in maintaining alumni records, networking, job opportunities, and communication between students and alumni.

## 🌐 Live Demo

**👉 [smart-alumni-frontend.onrender.com](https://smart-alumni-frontend.onrender.com)**

> Hosted on Render's free plan: the first visit after a quiet period can take up to a minute while the server wakes up.

---

## 🚀 Features

- 🔐 User Authentication (Login/Register)
- 👨‍🎓 Alumni Registration & Profile Management
- 🔍 Search Alumni by Name, Batch, or Company
- 💼 Job & Internship Posting
- 📰 Announcements & Events
- 💬 Communication between Students and Alumni
- 📊 Admin Dashboard to manage users and data

---

## 🛠️ Tech Stack

### Frontend:
- React
- React Router
- Bootstrap
- Axios

### Backend:
- Node.js
- Express.js
- JWT authentication
- Multer + Cloudinary (photo uploads)

### Database:
- MongoDB (MongoDB Atlas in production)

### Hosting:
- Render (backend web service + static frontend)

---

## 📁 Project Structure
```
smart-alumni-network/
│
├── frontend/     # React app (UI)
├── backend/      # Express API (routes, models, database)
├── render.yaml   # Render deployment blueprint
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/gauri272003/smart-alumni-network.git
cd smart-alumni-network
```

### 2️⃣ Set up the backend
```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm start              # runs on http://localhost:5000
```

### 3️⃣ Run the frontend
In a second terminal:
```bash
cd frontend
npm install
npm start              # opens http://localhost:3000
```

### 4️⃣ Create an admin account (optional)
```bash
cd backend
npm run create-admin
```
Or set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`; the admin is created when the server starts.

---

## 🚀 Deployment (Render + MongoDB Atlas)

1. Create a free MongoDB Atlas cluster and copy its connection string.
2. In Render: **New + → Blueprint**, pick this repo. It reads `render.yaml` and creates:
   - `smart-alumni-backend` (Node API): set `MONGO_URI` to the Atlas string.
   - `smart-alumni-frontend` (React site): set `REACT_APP_API_URL` to the backend's URL.
3. On the backend, also set:
   - `ADMIN_EMAIL` and `ADMIN_PASSWORD` to create the admin login.
   - `CLOUD_NAME`, `CLOUD_API_KEY` and `CLOUD_API_SECRET` so uploaded photos are stored on Cloudinary.

---

## 🌱 Future Enhancements
- 📱 Mobile Responsive Design
- 🤖 AI-based Alumni Recommendation
- 📧 Email Notifications
- 🔔 Real-time Chat System

---

## 🤝 Contribution

Contributions are welcome!
Feel free to fork this repository and submit pull requests.

---

## 👩‍💻 Author
**Gauri Suresh Kutarmare**
Final Year CSE Student
