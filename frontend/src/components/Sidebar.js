import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SERVER_URL } from '../utils/api';

const menuConfig = {
  alumni: [
    { to: '/alumni/dashboard', icon: 'bi-house-fill', label: 'Dashboard' },
    { to: '/alumni/profile', icon: 'bi-person-fill', label: 'My Profile' },
    { to: '/alumni/posts', icon: 'bi-newspaper', label: 'Posts' },
    { to: '/alumni/search', icon: 'bi-search', label: 'Search Alumni' },
    { to: '/alumni/events', icon: 'bi-calendar-event-fill', label: 'Events' },
  ],
  student: [
    { to: '/student/dashboard', icon: 'bi-house-fill', label: 'Dashboard' },
    { to: '/student/profile', icon: 'bi-person-fill', label: 'My Profile' },
    { to: '/student/posts', icon: 'bi-newspaper', label: 'View Posts' },
    { to: '/student/search', icon: 'bi-search', label: 'Search Alumni' },
    { to: '/student/events', icon: 'bi-calendar-event-fill', label: 'Events' },
  ],
  admin: [
    { to: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { to: '/admin/alumni', icon: 'bi-people-fill', label: 'Manage Alumni' },
    { to: '/admin/students', icon: 'bi-mortarboard-fill', label: 'Manage Students' },
    { to: '/admin/events', icon: 'bi-calendar-event-fill', label: 'Events' },
    { to: '/admin/posts', icon: 'bi-newspaper', label: 'Posts' },
  ],
};

const roleColors = { alumni: '#1a3c6b', student: '#198754', admin: '#dc3545' };
const roleLabels = { alumni: 'Alumni', student: 'Student', admin: 'Administrator' };

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;
  const menu = menuConfig[user.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const avatarSrc = user.profilePhoto ? `${SERVER_URL}${user.profilePhoto}` : null;

  return (
    <div className="dashboard-sidebar d-flex flex-column" style={{minHeight:'calc(100vh - 56px)'}}>
      {/* User info */}
      <div className="sidebar-user">
        {avatarSrc
          ? <img src={avatarSrc} alt="avatar" className="avatar" />
          : <div className="avatar avatar-placeholder mx-auto d-flex align-items-center justify-content-center"
              style={{width:72,height:72,borderRadius:'50%',background:'var(--primary)',color:'white',fontSize:'1.5rem',fontWeight:700,border:'3px solid var(--accent)'}}>
              {user.fullName?.charAt(0).toUpperCase()}
            </div>
        }
        <div className="name mt-2">{user.fullName}</div>
        <span className="badge mt-1" style={{background:roleColors[user.role]}}>
          {roleLabels[user.role]}
        </span>
      </div>

      {/* Menu items */}
      <nav className="flex-grow-1">
        {menu.map(item => (
          <Link key={item.to} to={item.to}
            className={`sidebar-link ${location.pathname === item.to ? 'active' : ''}`}>
            <i className={`bi ${item.icon}`}></i>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-top">
        <button className="btn btn-outline-danger w-100 btn-sm" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i>Logout
        </button>
      </div>
    </div>
  );
}
