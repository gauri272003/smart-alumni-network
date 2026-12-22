import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import API, { SERVER_URL } from '../../utils/api';

export default function AdminAlumni() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get('/admin/alumni').then(r => setAlumni(r.data)).finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id) => {
    try {
      await API.put(`/admin/alumni/${id}/approve`);
      setAlumni(prev => prev.map(a => a._id === id ? { ...a, isApproved: true } : a));
    } catch (err) { alert('Error approving alumni'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this alumni account?')) return;
    try {
      await API.delete(`/admin/alumni/${id}`);
      setAlumni(prev => prev.filter(a => a._id !== id));
    } catch (err) { alert('Error deleting'); }
  };

  const filtered = alumni.filter(a => {
    const matchesFilter = filter === 'all' || (filter === 'approved' ? a.isApproved : !a.isApproved);
    const matchesSearch = !search || a.fullName.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <h3 className="section-title">Manage Alumni</h3>

          <div className="d-flex gap-2 flex-wrap mb-3 align-items-center">
            <div className="search-wrap flex-grow-1" style={{ maxWidth: 320 }}>
              <i className="bi bi-search search-icon"></i>
              <input className="form-control search-bar" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..." />
            </div>
            {[['all', 'All'], ['pending', 'Pending'], ['approved', 'Approved']].map(([val, label]) => (
              <button key={val} className={`btn btn-sm ${filter === val ? 'btn-primary' : 'btn-outline-primary'}`}
                style={{ borderRadius: '20px' }} onClick={() => setFilter(val)}>{label}
                <span className="badge ms-1" style={{ background: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>
                  {val === 'all' ? alumni.length : val === 'pending' ? alumni.filter(a => !a.isApproved).length : alumni.filter(a => a.isApproved).length}
                </span>
              </button>
            ))}
          </div>

          {loading ? <div className="text-center py-5"><div className="spinner-border text-primary"></div></div> : (
            <div className="card border-0 stat-card overflow-hidden">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Branch</th>
                      <th>Batch</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0
                      ? <tr><td colSpan={6} className="text-center text-muted py-4">No alumni found.</td></tr>
                      : filtered.map(a => (
                        <tr key={a._id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {a.profilePhoto
                                ? <img src={`${SERVER_URL}${a.profilePhoto}`} alt="" style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover' }} />
                                : <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>{a.fullName?.charAt(0)}</div>
                              }
                              <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{a.fullName}</span>
                            </div>
                          </td>
                          <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{a.email}</td>
                          <td style={{ fontSize: '0.85rem' }}>{a.branch}</td>
                          <td style={{ fontSize: '0.85rem' }}>{a.batchFrom}–{a.batchTo}</td>
                          <td>
                            <span className={`badge ${a.isApproved ? 'bg-success' : 'bg-warning text-dark'}`}>
                              {a.isApproved ? 'Approved' : 'Pending'}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-1">
                              <Link to={`/admin/user/${a._id}`} className="btn btn-xs btn-outline-primary btn-sm" style={{ fontSize: '0.75rem', padding: '2px 8px' }}>
                                <i className="bi bi-eye"></i>
                              </Link>
                              {!a.isApproved && (
                                <button className="btn btn-xs btn-success btn-sm" style={{ fontSize: '0.75rem', padding: '2px 8px' }} onClick={() => handleApprove(a._id)}>
                                  <i className="bi bi-check-lg"></i>
                                </button>
                              )}
                              <button className="btn btn-xs btn-danger btn-sm" style={{ fontSize: '0.75rem', padding: '2px 8px' }} onClick={() => handleDelete(a._id)}>
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
