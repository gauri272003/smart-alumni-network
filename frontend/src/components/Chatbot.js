import React, { useState, useRef, useEffect } from 'react';

const alumniFAQ = [
  {
    keywords: ["hi", "hello", "hey", "how are you", "greetings"],
    answer:
      "Hello 👋 Welcome to the Sipna Alumni Portal! How can I help you today?",
  },
  {
    keywords: ["register", "signup", "create account", "join", "enroll"],
    answer:
      "To register, click the 'Alumni Registration' or 'Student Registration' button on the homepage navbar. Fill in all required details and submit. Your account will be activated after admin approval.",
  },
  {
    keywords: ["login", "sign in", "access", "log in"],
    answer:
      "Click 'Alumni Login' or 'Student Login' on the homepage. Enter your registered email and password. Note: login is only possible after admin approval.",
  },
  {
    keywords: ["admin", "administrator", "admin login"],
    answer:
      "Admin login is available via the 'Admin' button in the top navigation. Admins approve registrations, manage events, and oversee all portal activities.",
  },
  {
    keywords: ["approval", "pending", "waiting", "approved", "activate"],
    answer:
      "After registration, your account is reviewed by the admin. Once approved, you will be able to log in. Contact the admin if approval is delayed.",
  },
  {
    keywords: ["post", "create post", "share", "feed", "news"],
    answer:
      "Alumni can create posts (job openings, events, PG rooms, announcements) from the 'Posts' section in their dashboard. Students can only view posts, not create them.",
  },
  {
    keywords: ["event", "events", "upcoming", "schedule", "program"],
    answer:
      "Events are uploaded by the admin. Both alumni and students can view all events from the 'Events' section in their dashboard or the website Events page.",
  },
  {
    keywords: ["search", "find alumni", "find student", "directory"],
    answer:
      "Use the 'Search Alumni' section in your dashboard to search by name, surname, or batch year. You can view any approved user's profile and their posts.",
  },
  {
    keywords: ["profile", "update profile", "edit profile"],
    answer:
      "Go to 'My Profile' in your dashboard to view and update your information including photo, contact, working profile, and more.",
  },
  {
    keywords: ["password", "change password", "forgot password", "reset"],
    answer:
      "You can change your password from 'My Profile' → 'Change Password' section in the dashboard after logging in.",
  },
  {
    keywords: [
      "branch",
      "department",
      "cse",
      "it",
      "civil",
      "mechanical",
      "ete",
      "aids",
      "mba",
    ],
    answer:
      "Sipna College offers branches: CSE, IT, Electronics & Telecom, Civil, Mechanical, AI & Data Science, MBA, and Applied Science & Humanities.",
  },
  {
    keywords: ["batch", "year", "graduation", "passout"],
    answer:
      "You can search for alumni/students by batch year (e.g., 2022 to 2026). The portal includes all registered batches.",
  },
  {
    keywords: ["contact", "help", "support", "team"],
    answer:
      "For support, visit the Contact page. You can reach our team: Shejal Kolhe (9423663689), Shrutika Badode (7387530253), Dhanshri Wangal (9764477586), Vaishnavi Gawande (9881029626), Gauri Kutarmare (7249039490).",
  },
  {
    keywords: ["college", "sipna", "scet", "amravati", "university"],
    answer:
      "Sipna College of Engineering & Technology (SCET) is located in Amravati, Maharashtra. It is NAAC A+ accredited with NBA accreditation for all branches. Website: sipnaengg.ac.in",
  },
  {
    keywords: ["student", "students"],
    answer:
      "Students can register, log in after approval, view alumni posts and events, search for alumni/students, and update their own profile.",
  },
  {
    keywords: ["alumni"],
    answer:
      "Alumni can register, create posts, search and connect with other alumni and students, view events, and maintain their profile on the portal.",
  },
  {
    keywords: ["gallery", "photos", "images", "pictures"],
    answer:
      "Visit the Gallery page on the website to see photos from college events, alumni meets, and campus activities.",
  },
  {
    keywords: ["about"],
    answer:
      "The Sipna Alumni Portal connects past and present students of SCET Amravati. It enables networking, job sharing, event updates, and community building.",
  },
  {
    keywords: ["logout", "sign out"],
    answer:
      "Click the 'Logout' button at the bottom of the sidebar in your dashboard. You will be redirected to the website homepage.",
  },
  {
    keywords: ["thanks", "thank you", "bye", "goodbye", "ok", "okay"],
    answer:
      "You're welcome! 😊 If you have more questions, feel free to ask. Best wishes from the Sipna Alumni Portal team!",
  },
  {
    keywords: [
      "skills",
      "focus",
      "should i learn",
      "what to learn",
      "improve skills",
    ],
    answer:
      "It depends on your field, but generally focus on problem-solving, communication, and one strong technical skill. These are highly valued in any industry.",
  },
  {
    keywords: [
      "internship",
      "internships",
      "intern",
      "opportunity",
      "opportunities",
    ],
    answer:
      "Yes! Keep checking the portal regularly. Also, I recommend applying through LinkedIn and company career pages for better chances.",
  },
  {
    keywords: [
      "refer",
      "referral",
      "reference",
      "recommend me",
      "can you refer",
    ],
    answer:
      "Sure 😊 Please share your resume, and I'll check if there's a suitable opportunity in my organization.",
  },
  {
    keywords: ["grades", "marks", "cgpa", "percentage", "do grades matter"],
    answer:
      "Grades are important for shortlisting, especially in campus placements. But skills and projects matter even more in the long run.",
  },
  {
    keywords: [
      "project",
      "projects",
      "what project",
      "which project",
      "build project",
    ],
    answer:
      "Work on real-world projects that solve practical problems. For example, apps, websites, or systems related to your domain.",
  },
  {
    keywords: ["resume", "cv", "improve resume", "resume tips"],
    answer:
      "Keep it simple and clear. Highlight your projects, skills, and achievements. Use bullet points and avoid unnecessary details.",
  },
  {
    keywords: [
      "demand",
      "in demand",
      "trending skills",
      "which skills",
      "top skills",
    ],
    answer:
      "Currently, skills like programming, data analysis, AI, and communication skills are highly in demand across industries.",
  },
  {
    keywords: ["connected", "stay connected", "connect", "linkedin", "network"],
    answer:
      "You can follow me on the platform or connect via LinkedIn. Feel free to reach out anytime!",
  },
  {
    keywords: [
      "higher studies",
      "masters",
      "mtech",
      "mba",
      "job or study",
      "study or job",
      "pg",
    ],
    answer:
      "It depends on your goals 🎯 If you want specialization or research, go for higher studies. If you want practical exposure and financial independence, start with a job.",
  },
  {
    keywords: [
      "profile",
      "strong profile",
      "build profile",
      "linkedin profile",
      "online presence",
    ],
    answer:
      "Keep your LinkedIn updated, showcase projects, and stay active by sharing or learning content.",
  },
];

function getBotReply(input) {
  const lower = input.toLowerCase().trim();
  for (const entry of alumniFAQ) {
    if (entry.keywords.some(kw => lower.includes(kw))) return entry.answer;
  }
  return "I'm not sure about that. You can ask me about registration, login, events, posts, profile, search, or contact info. Or visit the Contact page for direct help! 😊";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: "Hello 👋 I'm the Sipna Alumni Assistant. Ask me anything about the portal!" }]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg = { from: 'user', text: trimmed };
    const botMsg = { from: 'bot', text: getBotReply(trimmed) };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleKey = (e) => { if (e.key === 'Enter') sendMessage(); };

  return (
    <div className="chatbot-fab">
      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="bot-avatar"><i className="bi bi-robot"></i></div>
            <div>
              <div style={{fontWeight:600,fontSize:'0.9rem'}}>Sipna Assistant</div>
              <div style={{fontSize:'0.72rem',opacity:0.8}}>Always here to help</div>
            </div>
            <button onClick={() => setOpen(false)} style={{marginLeft:'auto',background:'none',border:'none',color:'white',fontSize:'1.2rem',cursor:'pointer'}}>
              <i className="bi bi-x"></i>
            </button>
          </div>
          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>{m.text}</div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="chatbot-input">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
              placeholder="Type your question..." />
            <button onClick={sendMessage}><i className="bi bi-send-fill"></i></button>
          </div>
        </div>
      )}
      <button className="fab-btn" onClick={() => setOpen(!open)} title="Chat with us">
        <i className={`bi bi-${open ? 'x-lg' : 'chat-dots-fill'}`}></i>
      </button>
    </div>
  );
}
