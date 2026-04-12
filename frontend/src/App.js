import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Website pages
import HomePage from './pages/website/HomePage';
import AboutPage from './pages/website/AboutPage';
import EventsPage from './pages/website/EventsPage';
import GalleryPage from './pages/website/GalleryPage';
import ContactPage from './pages/website/ContactPage';

// Auth pages
import AlumniRegister from './pages/website/AlumniRegister';
import StudentRegister from './pages/website/StudentRegister';
import AlumniLogin from './pages/website/AlumniLogin';
import StudentLogin from './pages/website/StudentLogin';
import AdminLogin from './pages/website/AdminLogin';

// Alumni pages
import AlumniDashboard from './pages/alumni/AlumniDashboard';
import AlumniProfile from './pages/alumni/AlumniProfile';
import AlumniSearch from './pages/alumni/AlumniSearch';
import AlumniPosts from './pages/alumni/AlumniPosts';
import AlumniEvents from './pages/alumni/AlumniEvents';
import ViewUserProfile from './pages/alumni/ViewUserProfile';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import StudentSearch from './pages/student/StudentSearch';
import StudentPosts from './pages/student/StudentPosts';
import StudentEvents from './pages/student/StudentEvents';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAlumni from './pages/admin/AdminAlumni';
import AdminStudents from './pages/admin/AdminStudents';
import AdminEvents from './pages/admin/AdminEvents';
import AdminPosts from './pages/admin/AdminPosts';
import AdminViewUser from './pages/admin/AdminViewUser';

// Chatbot
import Chatbot from './components/Chatbot';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="d-flex justify-content-center align-items-center" style={{height:'100vh'}}><div className="spinner-border text-primary" /></div>;
  if (!user) return <Navigate to="/" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

function AppRoutes() {
  return (
    <>
      <Routes>
        {/* Website */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Auth */}
        <Route path="/alumni/register" element={<AlumniRegister />} />
        <Route path="/student/register" element={<StudentRegister />} />
        <Route path="/alumni/login" element={<AlumniLogin />} />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Alumni */}
        <Route path="/alumni/dashboard" element={<ProtectedRoute role="alumni"><AlumniDashboard /></ProtectedRoute>} />
        <Route path="/alumni/profile" element={<ProtectedRoute role="alumni"><AlumniProfile /></ProtectedRoute>} />
        <Route path="/alumni/search" element={<ProtectedRoute role="alumni"><AlumniSearch /></ProtectedRoute>} />
        <Route path="/alumni/posts" element={<ProtectedRoute role="alumni"><AlumniPosts /></ProtectedRoute>} />
        <Route path="/alumni/events" element={<ProtectedRoute role="alumni"><AlumniEvents /></ProtectedRoute>} />
        <Route path="/alumni/user/:id" element={<ProtectedRoute role="alumni"><ViewUserProfile /></ProtectedRoute>} />

        {/* Student */}
        <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
        <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />
        <Route path="/student/search" element={<ProtectedRoute role="student"><StudentSearch /></ProtectedRoute>} />
        <Route path="/student/posts" element={<ProtectedRoute role="student"><StudentPosts /></ProtectedRoute>} />
        <Route path="/student/events" element={<ProtectedRoute role="student"><StudentEvents /></ProtectedRoute>} />
        <Route path="/student/user/:id" element={<ProtectedRoute role="student"><ViewUserProfile /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/alumni" element={<ProtectedRoute role="admin"><AdminAlumni /></ProtectedRoute>} />
        <Route path="/admin/students" element={<ProtectedRoute role="admin"><AdminStudents /></ProtectedRoute>} />
        <Route path="/admin/events" element={<ProtectedRoute role="admin"><AdminEvents /></ProtectedRoute>} />
        <Route path="/admin/posts" element={<ProtectedRoute role="admin"><AdminPosts /></ProtectedRoute>} />
        <Route path="/admin/user/:id" element={<ProtectedRoute role="admin"><AdminViewUser /></ProtectedRoute>} />
      </Routes>
      <Chatbot />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
