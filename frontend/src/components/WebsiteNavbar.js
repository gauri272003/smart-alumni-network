import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function WebsiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'nav-link active fw-semibold' : 'nav-link';

  return (
    <>
      {/* Top info bar */}
      <div className="top-info-bar d-none d-md-block">
        <div className="container d-flex justify-content-between align-items-center">
          <span><i className="bi bi-telephone-fill me-1"></i> 0721-2522341/42</span>
          <span>Accredited by NAAC with Grade A+ | NBA Accredited All Branches</span>
          <span><i className="bi bi-envelope-fill me-1"></i> office@sipnaengg.ac.in</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="navbar navbar-expand-lg main-navbar py-2">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <div style={{background:'var(--accent)',borderRadius:'8px',padding:'6px 12px',fontFamily:'Merriweather,serif',fontWeight:900,color:'var(--primary-dark)',fontSize:'1.1rem',letterSpacing:'1px'}}>
              SIPNA <br/>ALUMNI
            </div>
           
          </Link>

          <button className="navbar-toggler border-0" onClick={() => setMenuOpen(!menuOpen)}
            style={{color:'white'}} aria-label="Toggle">
            <i className={`bi bi-${menuOpen ? 'x-lg' : 'list'} fs-4`} style={{color:'white'}}></i>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            {/* Website links */}
            <ul className="navbar-nav me-auto gap-1">
              {[['/', 'Home'], ['/about', 'About'], ['/events', 'Events'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([path, label]) => (
                <li className="nav-item" key={path}>
                  <Link className={isActive(path)} to={path} onClick={() => setMenuOpen(false)}>{label}</Link>
                </li>
              ))}
            </ul>

            {/* Auth buttons */}
            <ul className="navbar-nav gap-1 flex-wrap">
              <li className="nav-item">
                <Link className="btn btn-sm btn-outline-light me-1 mb-1" to="/student/register" onClick={() => setMenuOpen(false)}>
                  <i className="bi bi-person-plus me-1"></i>Student Reg
                </Link>
              </li>
              <li className="nav-item">
                <Link className="btn btn-sm btn-outline-light me-1 mb-1" to="/student/login" onClick={() => setMenuOpen(false)}>
                  <i className="bi bi-box-arrow-in-right me-1"></i>Student Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="btn btn-sm me-1 mb-1" style={{background:'var(--accent)',color:'var(--primary-dark)',fontWeight:600}} to="/alumni/register" onClick={() => setMenuOpen(false)}>
                  <i className="bi bi-person-plus me-1"></i>Alumni Reg
                </Link>
              </li>
              <li className="nav-item">
                <Link className="btn btn-sm me-1 mb-1" style={{background:'var(--accent)',color:'var(--primary-dark)',fontWeight:600}} to="/alumni/login" onClick={() => setMenuOpen(false)}>
                  <i className="bi bi-box-arrow-in-right me-1"></i>Alumni Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="btn btn-sm btn-danger mb-1" to="/admin/login" onClick={() => setMenuOpen(false)}>
                  <i className="bi bi-shield-lock me-1"></i>Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
