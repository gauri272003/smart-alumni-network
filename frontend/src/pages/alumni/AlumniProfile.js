import React, { useEffect, useState } from 'react';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import API, { SERVER_URL } from '../../utils/api';

const branches = ['CSE', 'IT', 'Electronics & Telecom', 'Civil', 'Mechanical', 'AI & Data Science', 'MBA', 'Applied Science & Humanities'];
const batchYears = Array.from({ length: 20 }, (_, i) => 2010 + i);

export default function AlumniProfile() {
  const { user, login, token } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [photo, setPhoto] = useState(null);
  const [pwData, setPwData] = useState({ currentPassword: '', newPassword: '', confirmNew: '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get('/alumni/profile').then(r => {
      setProfile(r.data);
      setFormData(r.data);
    }).catch(() => {});
  }, []);

  const handleUpdate = async e => {
    e.preventDefault();
    setMsg(''); setErr('');
    setLoading(true);
    try {
      const fd = new FormData();
      ['fullName', 'contactNumber', 'branch', 'currentWorkingProfile', 'college', 'batchFrom', 'batchTo'].forEach(k => fd.append(k, formData[k] || ''));
      if (photo) fd.append('profilePhoto', photo);
      const res = await API.put('/alumni/profile', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setProfile(res.data);
      login({ ...user, ...res.data }, token);
      setEditMode(false);
      setMsg('Profile updated successfully!');
    } catch (e) { setErr(e.response?.data?.message || 'Update failed'); }
    finally { setLoading(false); }
  };

  const handlePwChange = async e => {
    e.preventDefault();
    setPwMsg(''); setPwErr('');
    if (pwData.newPassword !== pwData.confirmNew) return setPwErr('Passwords do not match');
    try {
      await API.put('/alumni/change-password', { currentPassword: pwData.currentPassword, newPassword: pwData.newPassword });
      setPwMsg('Password changed successfully!');
      setPwData({ currentPassword: '', newPassword: '', confirmNew: '' });
    } catch (e) { setPwErr(e.response?.data?.message || 'Error'); }
  };

  if (!profile) return <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}><div className="spinner-border text-primary"></div></div>;

  const avatarSrc = profile.profilePhoto ? `${SERVER_URL}${profile.profilePhoto}` : null;

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1">
          {/* Cover */}
          <div className="profile-cover"></div>
          <div className="profile-avatar-wrap d-flex align-items-end gap-3 mb-3">
            {avatarSrc
              ? <img src={avatarSrc} alt="avatar" className="profile-avatar" />
              : <div className="profile-avatar d-flex align-items-center justify-content-center" style={{ background: 'var(--primary)', color: 'white', fontSize: '2.5rem', fontWeight: 700 }}>{profile.fullName?.charAt(0)}</div>
            }
            <div className="pb-2">
              <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, margin: 0 }}>{profile.fullName}</h4>
              <span className="badge" style={{ background: 'var(--primary)' }}>Alumni</span>
              <span className="ms-2 text-muted small">{profile.branch} | {profile.batchFrom}–{profile.batchTo}</span>
            </div>
            <button className="btn btn-outline-primary btn-sm ms-auto mb-2" onClick={() => setEditMode(!editMode)}>
              <i className={`bi bi-${editMode ? 'x' : 'pencil'} me-1`}></i>{editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          <div className="px-4 pb-5">
            {msg && <div className="alert alert-success py-2">{msg}</div>}
            {err && <div className="alert alert-danger py-2">{err}</div>}

            {!editMode ? (
              <div className="row g-3">
                <div className="col-md-8">
                  <div className="card border-0 stat-card p-4">
                    <h5 className="section-title">Profile Information</h5>
                    <div className="row g-3 mt-1">
                      {[
                        ['Full Name', profile.fullName],
                        ['Email', profile.email],
                        ['Contact Number', profile.contactNumber],
                        ['Branch', profile.branch],
                        ['Batch', `${profile.batchFrom} – ${profile.batchTo}`],
                        ['Current Profile', profile.currentWorkingProfile || 'Not specified'],
                        ['College', profile.college],
                      ].map(([label, value]) => (
                        <div key={label} className="col-sm-6">
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
                          <div style={{ fontWeight: 500, marginTop: 2 }}>{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 stat-card p-4">
                    <h5 className="section-title">Change Password</h5>
                    {pwMsg && <div className="alert alert-success py-2 small">{pwMsg}</div>}
                    {pwErr && <div className="alert alert-danger py-2 small">{pwErr}</div>}
                    <form onSubmit={handlePwChange}>
                      <div className="mb-2">
                        <label className="form-label small fw-semibold">Current Password</label>
                        <input className="form-control form-control-sm" type="password" value={pwData.currentPassword} onChange={e => setPwData({ ...pwData, currentPassword: e.target.value })} required />
                      </div>
                      <div className="mb-2">
                        <label className="form-label small fw-semibold">New Password</label>
                        <input className="form-control form-control-sm" type="password" value={pwData.newPassword} onChange={e => setPwData({ ...pwData, newPassword: e.target.value })} required minLength={6} />
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold">Confirm New Password</label>
                        <input className="form-control form-control-sm" type="password" value={pwData.confirmNew} onChange={e => setPwData({ ...pwData, confirmNew: e.target.value })} required />
                      </div>
                      <button className="btn btn-sm w-100" style={{ background: 'var(--primary)', color: 'white', fontWeight: 600 }} type="submit">Update Password</button>
                    </form>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card border-0 stat-card p-4" style={{ maxWidth: 620 }}>
                <h5 className="section-title">Edit Profile</h5>
                <form onSubmit={handleUpdate}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Full Name</label>
                      <input className="form-control" value={formData.fullName || ''} onChange={e => setFormData({ ...formData, fullName: e.target.value })} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Contact Number</label>
                      <input className="form-control" value={formData.contactNumber || ''} onChange={e => setFormData({ ...formData, contactNumber: e.target.value })} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Branch</label>
                      <select className="form-select" value={formData.branch || ''} onChange={e => setFormData({ ...formData, branch: e.target.value })}>
                        {branches.map(b => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small fw-semibold">Batch From</label>
                      <select className="form-select" value={formData.batchFrom || ''} onChange={e => setFormData({ ...formData, batchFrom: e.target.value })}>
                        {batchYears.map(y => <option key={y}>{y}</option>)}
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small fw-semibold">Batch To</label>
                      <select className="form-select" value={formData.batchTo || ''} onChange={e => setFormData({ ...formData, batchTo: e.target.value })}>
                        {batchYears.map(y => <option key={y}>{y}</option>)}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Current Working Profile</label>
                      <input className="form-control" value={formData.currentWorkingProfile || ''} onChange={e => setFormData({ ...formData, currentWorkingProfile: e.target.value })} />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">College</label>
                      <input className="form-control" value={formData.college || ''} onChange={e => setFormData({ ...formData, college: e.target.value })} />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Profile Photo</label>
                      <input className="form-control" type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
                    </div>
                  </div>
                  <div className="d-flex gap-2 mt-3">
                    <button className="btn" style={{ background: 'var(--primary)', color: 'white', fontWeight: 600 }} type="submit" disabled={loading}>
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button className="btn btn-outline-secondary" type="button" onClick={() => setEditMode(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
