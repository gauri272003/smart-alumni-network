import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../utils/api';

const branches = ['CSE', 'IT', 'Electronics & Telecom', 'Civil', 'Mechanical', 'AI & Data Science', 'MBA', 'Applied Science & Humanities'];

function RegisterForm({ role }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '', contactNumber: '', batchFrom: '', batchTo: '',
    branch: '', currentWorkingProfile: '', email: '', password: '', confirmPassword: '',
    college: 'Sipna College of Engineering and Technology, Amravati'
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([k, v]) => { if (k !== 'confirmPassword') fd.append(k, v); });
      if (photo) fd.append('profilePhoto', photo);
      await API.post(`/auth/register/${role}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess('Registration successful! Please wait for admin approval before logging in.');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const isAlumni = role === 'alumni';
  const batchYears = Array.from({ length: 20 }, (_, i) => 2010 + i);

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 580 }}>
        <div className="logo">
          <div style={{ background: 'var(--primary)', borderRadius: '12px', padding: '10px 20px', display: 'inline-block', fontFamily: 'Merriweather,serif', fontWeight: 900, color: 'white', fontSize: '1.4rem', letterSpacing: '1px' }}>SIPNA</div>
        </div>
        <h2>{isAlumni ? 'Alumni' : 'Student'} Registration</h2>
        <p className="subtitle">Create your account to join the Sipna Alumni Portal</p>

        {error && <div className="alert alert-danger py-2"><i className="bi bi-exclamation-circle me-2"></i>{error}</div>}
        {success && (
          <div className="alert alert-success py-2">
            <i className="bi bi-check-circle me-2"></i>{success}
            <div className="mt-2">
              <Link to={`/${role}/login`} className="btn btn-sm btn-success">Go to Login</Link>
            </div>
          </div>
        )}

        {!success && (
          <form onSubmit={onSubmit}>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label fw-semibold small">Full Name *</label>
                <input className="form-control" name="fullName" value={formData.fullName} onChange={onChange} required placeholder="Enter your full name" />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Contact Number *</label>
                <input className="form-control" name="contactNumber" value={formData.contactNumber} onChange={onChange} required placeholder="10-digit mobile number" maxLength={10} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Branch *</label>
                <select className="form-select" name="branch" value={formData.branch} onChange={onChange} required>
                  <option value="">Select Branch</option>
                  {branches.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Batch From *</label>
                <select className="form-select" name="batchFrom" value={formData.batchFrom} onChange={onChange} required>
                  <option value="">Year</option>
                  {batchYears.map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Batch To *</label>
                <select className="form-select" name="batchTo" value={formData.batchTo} onChange={onChange} required>
                  <option value="">Year</option>
                  {batchYears.map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold small">Current Working Profile</label>
                <input className="form-control" name="currentWorkingProfile" value={formData.currentWorkingProfile} onChange={onChange} placeholder="e.g. Software Engineer at TCS" />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold small">College</label>
                <input className="form-control" name="college" value={formData.college} onChange={onChange} />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold small">Email *</label>
                <input className="form-control" type="email" name="email" value={formData.email} onChange={onChange} required placeholder="your@email.com" />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Password *</label>
                <input className="form-control" type="password" name="password" value={formData.password} onChange={onChange} required placeholder="Min 6 characters" minLength={6} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Confirm Password *</label>
                <input className="form-control" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={onChange} required placeholder="Re-enter password" />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold small">Profile Photo</label>
                <input className="form-control" type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
                <div className="form-text">Optional. Max 5MB.</div>
              </div>
            </div>

            <button className="btn w-100 mt-4 btn-primary-custom" type="submit" disabled={loading}
              style={{ background: 'var(--primary)', color: 'white', fontWeight: 600, borderRadius: '8px', padding: '12px' }}>
              {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Registering...</> : 'Register'}
            </button>

            <p className="text-center mt-3 text-muted small">
              Already registered? <Link to={`/${role}/login`} style={{ color: 'var(--primary)', fontWeight: 600 }}>Login here</Link>
            </p>
            <p className="text-center text-muted small">
              <Link to="/" style={{ color: 'var(--text-muted)' }}><i className="bi bi-arrow-left me-1"></i>Back to Home</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export function AlumniRegister() { return <RegisterForm role="alumni" />; }
export function StudentRegister() { return <RegisterForm role="student" />; }
export default AlumniRegister;
