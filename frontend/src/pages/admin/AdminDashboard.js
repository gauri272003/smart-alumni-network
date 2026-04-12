import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalAlumni: 0, approvedAlumni: 0, pendingAlumni: 0,
    totalStudents: 0, approvedStudents: 0, pendingStudents: 0,
    totalPosts: 0, totalEvents: 0, upcomingEvents: 0
  });

  useEffect(() => {
    API.get('/admin/dashboard-stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const cards = [
    { icon: 'bi-people-fill', label: 'Total Alumni', value: stats.totalAlumni, sub: `${stats.pendingAlumni} pending`, color: '#1a3c6b', link: '/admin/alumni', linkLabel: 'Manage Alumni' },
    { icon: 'bi-mortarboard-fill', label: 'Total Students', value: stats.totalStudents, sub: `${stats.pendingStudents} pending`, color: '#198754', link: '/admin/students', linkLabel: 'Manage Students' },
    { icon: 'bi-newspaper', label: 'Total Posts', value: stats.totalPosts, sub: 'All posts', color: '#6f42c1', link: '/admin/posts', linkLabel: 'View Posts' },
    { icon: 'bi-calendar-event-fill', label: 'Total Events', value: stats.totalEvents, sub: `${stats.upcomingEvents} upcoming`, color: '#fd7e14', link: '/admin/events', linkLabel: 'Manage Events' },
    { icon: 'bi-person-check-fill', label: 'Approved Alumni', value: stats.approvedAlumni, sub: 'Active accounts', color: '#20c997', link: '/admin/alumni', linkLabel: 'View All' },
    { icon: 'bi-person-check-fill', label: 'Approved Students', value: stats.approvedStudents, sub: 'Active accounts', color: '#0d6efd', link: '/admin/students', linkLabel: 'View All' },
  ];

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <div className="mb-4">
            <h3 style={{ fontFamily: 'Merriweather,serif', color: '#dc3545' }}>Admin Dashboard</h3>
            <p className="text-muted">Welcome, {user?.fullName}. Manage the entire portal from here.</p>
          </div>

          {(stats.pendingAlumni > 0 || stats.pendingStudents > 0) && (
            <div className="alert alert-warning d-flex align-items-center gap-2 mb-4" style={{ borderRadius: 12 }}>
              <i className="bi bi-exclamation-triangle-fill fs-5"></i>
              <span>
                <strong>{stats.pendingAlumni + stats.pendingStudents}</strong> pending approval(s) —&nbsp;
                <Link to="/admin/alumni" className="alert-link">Review Alumni</Link> |&nbsp;
                <Link to="/admin/students" className="alert-link">Review Students</Link>
              </span>
            </div>
          )}

          <div className="row g-3">
            {cards.map(card => (
              <div key={card.label} className="col-sm-6 col-xl-4">
                <div className="stat-card card p-4 h-100">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <div className="icon-box" style={{ background: `${card.color}20` }}>
                      <i className={`bi ${card.icon}`} style={{ color: card.color }}></i>
                    </div>
                    <span style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Merriweather,serif', color: card.color }}>{card.value}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{card.label}</div>
                  <div className="text-muted small mb-2">{card.sub}</div>
                  <Link to={card.link} className="btn btn-sm" style={{ background: `${card.color}15`, color: card.color, border: 'none', fontWeight: 600, fontSize: '0.78rem', borderRadius: '20px' }}>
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
                { icon: 'bi-person-check', label: 'Approve Alumni', link: '/admin/alumni', color: '#1a3c6b' },
                { icon: 'bi-person-check', label: 'Approve Students', link: '/admin/students', color: '#198754' },
                { icon: 'bi-calendar-plus', label: 'Add Event', link: '/admin/events', color: '#fd7e14' },
                { icon: 'bi-pencil-square', label: 'Create Post', link: '/admin/posts', color: '#6f42c1' },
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
