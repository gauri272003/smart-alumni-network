import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardNavbar() {
  const { user } = useAuth();

  const homeLink = user ? `/${user.role}/dashboard` : '/';
  const roleColor = { alumni: 'var(--primary)', student: 'var(--success)', admin: '#dc3545' };

  return (
    <nav className="navbar py-2" style={{background: roleColor[user?.role] || 'var(--primary)', borderBottom:'3px solid var(--accent)', position:'sticky', top:0, zIndex:1030}}>
      <div className="container-fluid px-3">
        <Link className="navbar-brand d-flex align-items-center gap-2" to={homeLink}>
          <div style={{background:'var(--accent)',borderRadius:'6px',padding:'4px 10px',fontFamily:'Merriweather,serif',fontWeight:900,color:'var(--primary-dark)',fontSize:'0.95rem'}}>
            SIPNA
          </div>
          <span style={{color:'white',fontWeight:700,fontSize:'0.9rem'}}>Alumni Portal</span>
        </Link>
        <div className="d-flex align-items-center gap-2">
          <span className="badge" style={{background:'rgba(255,255,255,0.2)',color:'white',fontWeight:500,fontSize:'0.78rem'}}>
            {user?.role?.toUpperCase()} PORTAL
          </span>
          <Link to="/" className="btn btn-sm btn-outline-light">
            <i className="bi bi-house me-1"></i>Website
          </Link>
        </div>
      </div>
    </nav>
  );
}
