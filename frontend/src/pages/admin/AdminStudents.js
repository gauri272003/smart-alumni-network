import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import API, { SERVER_URL } from '../../utils/api';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get('/admin/students').then(r => setStudents(r.data)).finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id) => {
    try {
      await API.put(`/admin/students/${id}/approve`);
      setStudents(prev => prev.map(s => s._id === id ? { ...s, isApproved: true } : s));
    } catch { alert('Error approving student'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student account?')) return;
    try {
      await API.delete(`/admin/students/${id}`);
      setStudents(prev => prev.filter(s => s._id !== id));
    } catch { alert('Error deleting'); }
  };

  const filtered = students.filter(s => {
    const matchesFilter = filter === 'all' || (filter === 'approved' ? s.isApproved : !s.isApproved);
    const matchesSearch = !search || s.fullName.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <h3 className="section-title">Manage Students</h3>

          <div className="d-flex gap-2 flex-wrap mb-3 align-items-center">
            <div className="search-wrap flex-grow-1" style={{ maxWidth: 320 }}>
              <i className="bi bi-search search-icon"></i>
              <input className="form-control search-bar" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..." />
            </div>
            {[['all', 'All'], ['pending', 'Pending'], ['approved', 'Approved']].map(([val, label]) => (
              <button key={val} className={`btn btn-sm ${filter === val ? 'btn-success' : 'btn-outline-success'}`}
                style={{ borderRadius: '20px' }} onClick={() => setFilter(val)}>{label}
                <span className="badge ms-1" style={{ background: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>
                  {val === 'all' ? students.length : val === 'pending' ? students.filter(s => !s.isApproved).length : students.filter(s => s.isApproved).length}
                </span>
              </button>
            ))}
          </div>

          {loading ? <div className="text-center py-5"><div className="spinner-border text-success"></div></div> : (
            <div className="card border-0 stat-card overflow-hidden">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead style={{ background: '#198754' }}>
                    <tr>
                      <th style={{ background: '#198754', color: 'white' }}>Name</th>
                      <th style={{ background: '#198754', color: 'white' }}>Email</th>
                      <th style={{ background: '#198754', color: 'white' }}>Branch</th>
                      <th style={{ background: '#198754', color: 'white' }}>Batch</th>
                      <th style={{ background: '#198754', color: 'white' }}>Status</th>
                      <th style={{ background: '#198754', color: 'white' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0
                      ? <tr><td colSpan={6} className="text-center text-muted py-4">No students found.</td></tr>
                      : filtered.map(s => (
                        <tr key={s._id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {s.profilePhoto
                                ? <img src={`${SERVER_URL}${s.profilePhoto}`} alt="" style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover' }} />
                                : <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#198754', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>{s.fullName?.charAt(0)}</div>
                              }
                              <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{s.fullName}</span>
                            </div>
                          </td>
                          <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{s.email}</td>
                          <td style={{ fontSize: '0.85rem' }}>{s.branch}</td>
                          <td style={{ fontSize: '0.85rem' }}>{s.batchFrom}–{s.batchTo}</td>
                          <td><span className={`badge ${s.isApproved ? 'bg-success' : 'bg-warning text-dark'}`}>{s.isApproved ? 'Approved' : 'Pending'}</span></td>
                          <td>
                            <div className="d-flex gap-1">
                              <Link to={`/admin/user/${s._id}`} className="btn btn-sm btn-outline-primary" style={{ fontSize: '0.75rem', padding: '2px 8px' }}><i className="bi bi-eye"></i></Link>
                              {!s.isApproved && (
                                <button className="btn btn-sm btn-success" style={{ fontSize: '0.75rem', padding: '2px 8px' }} onClick={() => handleApprove(s._id)}><i className="bi bi-check-lg"></i></button>
                              )}
                              <button className="btn btn-sm btn-danger" style={{ fontSize: '0.75rem', padding: '2px 8px' }} onClick={() => handleDelete(s._id)}><i className="bi bi-trash"></i></button>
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
