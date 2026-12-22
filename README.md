# Smart Alumni Network Portal

A web-based Alumni Network Portal designed to connect students and alumni of an institute. This platform helps in maintaining alumni records, networking, job opportunities, and communication between students and alumni.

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
- HTML
- CSS
- JavaScript

### Backend:
- Node.js
- Express.js

### Database:
- MongoDB

---

## 📁 Project Structure
sipna-alumni-portal/
│
├── frontend/ # UI part (HTML, CSS, JS)
├── backend/ # Server-side code (API, database)
└── README.md

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/gauri272003/smart-alumni-network.git
cd sipna-alumni-portal

---
cd backend
npm install
npm start
5️⃣ Run frontend
Open frontend/index.html in browser
OR
Use Live Server in VS Code
🌐 Future Enhancements
📱 Mobile Responsive Design
🤖 AI-based Alumni Recommendation
📧 Email Notifications
🔔 Real-time Chat System
🌍 Deployment on Cloud
🤝 Contribution

Contributions are welcome!
Feel free to fork this repository and submit pull requests.


👩‍💻 Author
Gauri Suresh Kutarmare
Final Year CSE Student

## 🚀 Deployment (Render + MongoDB Atlas)

1. Create a free MongoDB Atlas cluster and copy its connection string.
2. In Render: **New + → Blueprint**, pick this repo. It reads `render.yaml` and creates:
   - `smart-alumni-backend` (Node API): paste the Atlas string into `MONGO_URI`.
   - `smart-alumni-frontend` (React site): set `REACT_APP_API_URL` to the backend's URL.
3. Locally, copy `backend/.env.example` to `backend/.env`; the frontend uses `http://localhost:5000` when `REACT_APP_API_URL` is not set.
