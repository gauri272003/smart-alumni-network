import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5>Sipna Alumni Portal</h5>
            <p style={{fontSize:'0.85rem',lineHeight:1.8}}>
              Sipna College of Engineering & Technology, Amravati.<br/>
              Connecting graduates, empowering futures. NAAC A+ accredited institution.
            </p>
            <div className="d-flex gap-2 mt-3">
              {['facebook', 'twitter', 'linkedin', 'instagram', 'youtube'].map(s => (
                <a key={s} href="#!" className="btn btn-sm" style={{background:'rgba(255,255,255,0.1)',color:'white',borderRadius:'50%',width:'36px',height:'36px',display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <i className={`bi bi-${s}`}></i>
                </a>
              ))}
            </div>
          </div>
          <div className="col-md-2">
            <h5>Quick Links</h5>
            <ul className="list-unstyled" style={{fontSize:'0.85rem',lineHeight:2.2}}>
              {[['/', 'Home'], ['/about', 'About'], ['/events', 'Events'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}><Link to={to}><i className="bi bi-chevron-right me-1" style={{fontSize:'0.7rem'}}></i>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Portal</h5>
            <ul className="list-unstyled" style={{fontSize:'0.85rem',lineHeight:2.2}}>
              {[['/alumni/register','Alumni Registration'],['/student/register','Student Registration'],['/alumni/login','Alumni Login'],['/student/login','Student Login'],['/admin/login','Admin Login']].map(([to, label]) => (
                <li key={to}><Link to={to}><i className="bi bi-chevron-right me-1" style={{fontSize:'0.7rem'}}></i>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Contact</h5>
            <ul className="list-unstyled" style={{fontSize:'0.85rem',lineHeight:2}}>
              <li><i className="bi bi-geo-alt-fill me-2" style={{color:'var(--accent)'}}></i>SCET, Amravati, Maharashtra</li>
              <li><i className="bi bi-telephone-fill me-2" style={{color:'var(--accent)'}}></i>0721-2522341/42</li>
              <li><i className="bi bi-envelope-fill me-2" style={{color:'var(--accent)'}}></i>office@sipnaengg.ac.in</li>
              <li><i className="bi bi-globe me-2" style={{color:'var(--accent)'}}></i>
                <a href="https://sipnaengg.ac.in" target="_blank" rel="noreferrer">sipnaengg.ac.in</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Sipna College of Engineering & Technology, Amravati. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
