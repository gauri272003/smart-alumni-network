import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';

export default function AlumniDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalAlumni: 0, totalStudents: 0, totalPosts: 0, totalEvents: 0, upcomingEvents: 0 });

  useEffect(() => {
    API.get('/alumni/dashboard-stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const cards = [
    { icon: 'bi-people-fill', label: 'Total Alumni', value: stats.totalAlumni, color: '#1a3c6b', link: '/alumni/search', linkLabel: 'Search Alumni' },
    { icon: 'bi-mortarboard-fill', label: 'Total Students', value: stats.totalStudents, color: '#198754', link: '/alumni/search', linkLabel: 'Search Students' },
    { icon: 'bi-newspaper', label: 'Total Posts', value: stats.totalPosts, color: '#6f42c1', link: '/alumni/posts', linkLabel: 'View Posts' },
    { icon: 'bi-calendar-event-fill', label: 'Total Events', value: stats.totalEvents, color: '#fd7e14', link: '/alumni/events', linkLabel: 'View Events' },
    { icon: 'bi-calendar-check-fill', label: 'Upcoming Events', value: stats.upcomingEvents, color: '#dc3545', link: '/alumni/events', linkLabel: 'View Upcoming' },
  ];

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}>
          <Sidebar />
        </div>
        <div className="flex-grow-1 p-4">
          <div className="mb-4">
            <h3 style={{ fontFamily: 'Merriweather,serif', color: 'var(--primary)' }}>
              Welcome back, {user?.fullName?.split(' ')[0]}! 👋
            </h3>
            <p className="text-muted">Here's an overview of the alumni portal activity.</p>
          </div>

          <div className="row g-3">
            {cards.map(card => (
              <div key={card.label} className="col-sm-6 col-xl-4">
                <div className="stat-card card p-4 h-100">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="icon-box" style={{ background: `${card.color}20` }}>
                      <i className={`bi ${card.icon}`} style={{ color: card.color }}></i>
                    </div>
                    <span style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Merriweather,serif', color: card.color }}>{card.value}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-dark)' }}>{card.label}</div>
                  <Link to={card.link} className="btn btn-sm mt-2" style={{ background: `${card.color}15`, color: card.color, border: 'none', fontWeight: 600, fontSize: '0.78rem', borderRadius: '20px' }}>
                    {card.linkLabel} <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-4">
            <h5 className="section-title">Quick Actions</h5>
            <div className="row g-3">
              {[
                { icon: 'bi-pencil-square', label: 'Create Post', link: '/alumni/posts', color: '#1a3c6b' },
                { icon: 'bi-search', label: 'Search Alumni', link: '/alumni/search', color: '#198754' },
                { icon: 'bi-calendar-event', label: 'View Events', link: '/alumni/events', color: '#fd7e14' },
                { icon: 'bi-person-circle', label: 'Update Profile', link: '/alumni/profile', color: '#6f42c1' },
              ].map(a => (
                <div key={a.label} className="col-6 col-md-3">
                  <Link to={a.link} className="card border-0 p-3 text-center stat-card text-decoration-none d-block">
                    <div style={{ width: 48, height: 48, background: `${a.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', fontSize: '1.3rem' }}>
                      <i className={`bi ${a.icon}`} style={{ color: a.color }}></i>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-dark)' }}>{a.label}</div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
