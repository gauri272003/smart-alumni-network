import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

function LoginForm({ role }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const isAdmin = role === 'admin';
  const redirectMap = { alumni: '/alumni/dashboard', student: '/student/dashboard', admin: '/admin/dashboard' };
  const titleMap = { alumni: 'Alumni Login', student: 'Student Login', admin: 'Admin Login' };
  const iconMap = { alumni: 'bi-mortarboard-fill', student: 'bi-book-fill', admin: 'bi-shield-lock-fill' };
  const colorMap = { alumni: 'var(--primary)', student: 'var(--success)', admin: '#dc3545' };

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isAdmin ? '/auth/admin/login' : '/auth/login';
      const payload = isAdmin ? { email, password } : { email, password, role };
      const res = await API.post(endpoint, payload);
      login(res.data.user, res.data.token);
      navigate(redirectMap[res.data.user.role]);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 420 }}>
        <div className="logo">
          <div style={{ background: colorMap[role], borderRadius: '12px', padding: '10px 20px', display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'Merriweather,serif', fontWeight: 900, color: 'white', fontSize: '1.2rem' }}>
            <i className={`bi ${iconMap[role]}`}></i> SIPNA
          </div>
        </div>
        <h2 style={{ color: colorMap[role] }}>{titleMap[role]}</h2>
        <p className="subtitle">Sign in to access your {role} dashboard</p>

        {error && <div className="alert alert-danger py-2"><i className="bi bi-exclamation-circle me-2"></i>{error}</div>}

        {isAdmin && (
          <div className="alert alert-info py-2 small mb-3">
            <i className="bi bi-info-circle me-2"></i>
            First time? Seed admin at: <code>POST /api/admin/seed</code><br />
            Default: admin@sipna.edu / admin@123
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold small">Email Address</label>
            <input className="form-control" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com" />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold small">Password</label>
            <input className="form-control" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Enter password" />
          </div>

          <button className="btn w-100 fw-semibold" type="submit" disabled={loading}
            style={{ background: colorMap[role], color: 'white', borderRadius: '8px', padding: '12px', fontSize: '1rem' }}>
            {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Logging in...</> : <>Sign In <i className="bi bi-arrow-right ms-1"></i></>}
          </button>
        </form>

        <hr className="my-3" />
        {!isAdmin && (
          <p className="text-center text-muted small">
            Don't have an account? <Link to={`/${role}/register`} style={{ color: colorMap[role], fontWeight: 600 }}>Register here</Link>
          </p>
        )}
        <p className="text-center text-muted small">
          <Link to="/" style={{ color: 'var(--text-muted)' }}><i className="bi bi-arrow-left me-1"></i>Back to Home</Link>
        </p>
      </div>
    </div>
  );
}

export function AlumniLogin() { return <LoginForm role="alumni" />; }
export function StudentLogin() { return <LoginForm role="student" />; }
export function AdminLogin() { return <LoginForm role="admin" />; }
export default AlumniLogin;
