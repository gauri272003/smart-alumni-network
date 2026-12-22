import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import API, { SERVER_URL } from '../../utils/api';

export default function AlumniSearch() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [batch, setBatch] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const isStudent = user?.role === 'student';
  const baseRoute = isStudent ? '/student' : '/alumni';
  const apiBase = isStudent ? '/students' : '/alumni';

  const handleSearch = async e => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const params = {};
      if (query.trim()) params.query = query.trim();
      if (batch) params.batch = batch;
      const res = await API.get(`${apiBase}/search`, { params });
      setResults(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const batchYears = Array.from({ length: 20 }, (_, i) => 2010 + i);
  const roleColor = { alumni: 'var(--primary)', student: '#198754' };

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <h3 className="section-title">Search Alumni & Students</h3>
          <p className="text-muted small mb-4">Search by name, surname, or batch year.</p>

          <div className="card border-0 stat-card p-4 mb-4" style={{ maxWidth: 560 }}>
            <form onSubmit={handleSearch}>
              <div className="row g-3">
                <div className="col-md-7">
                  <label className="form-label small fw-semibold">Name / Surname</label>
                  <div className="search-wrap">
                    <i className="bi bi-search search-icon"></i>
                    <input className="form-control search-bar" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or surname..." />
                  </div>
                </div>
                <div className="col-md-3">
                  <label className="form-label small fw-semibold">Batch Year</label>
                  <select className="form-select" value={batch} onChange={e => setBatch(e.target.value)}>
                    <option value="">Any Year</option>
                    {batchYears.map(y => <option key={y}>{y}</option>)}
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn w-100" style={{ background: 'var(--primary)', color: 'white', fontWeight: 600 }} type="submit">
                    <i className="bi bi-search"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {loading && <div className="text-center py-4"><div className="spinner-border text-primary"></div></div>}

          {!loading && searched && results.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-person-x fs-1 text-muted"></i>
              <p className="text-muted mt-3">No results found. Try a different name or batch year.</p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <p className="text-muted small mb-3">{results.length} result(s) found</p>
              <div className="row g-3">
                {results.map(u => {
                  const avatarSrc = u.profilePhoto ? `${SERVER_URL}${u.profilePhoto}` : null;
                  return (
                    <div key={u._id} className="col-sm-6 col-lg-4">
                      <div className="card border-0 stat-card p-3 h-100">
                        <div className="d-flex align-items-center gap-3 mb-2">
                          {avatarSrc
                            ? <img src={avatarSrc} alt="avatar" style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }} />
                            : <div style={{ width: 52, height: 52, borderRadius: '50%', background: roleColor[u.role] || 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.2rem', flexShrink: 0 }}>
                                {u.fullName?.charAt(0)}
                              </div>
                          }
                          <div className="flex-grow-1 min-w-0">
                            <div style={{ fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.fullName}</div>
                            <span className="badge" style={{ background: roleColor[u.role] || 'var(--primary)', fontSize: '0.65rem' }}>{u.role}</span>
                          </div>
                        </div>
                        <div className="text-muted small" style={{ lineHeight: 1.8 }}>
                          <div><i className="bi bi-diagram-3 me-1"></i>{u.branch}</div>
                          <div><i className="bi bi-calendar me-1"></i>Batch {u.batchFrom}–{u.batchTo}</div>
                          {u.currentWorkingProfile && <div><i className="bi bi-briefcase me-1"></i>{u.currentWorkingProfile}</div>}
                        </div>
                        <Link to={`${baseRoute}/user/${u._id}`} className="btn btn-sm mt-2 w-100" style={{ background: 'rgba(26,60,107,0.08)', color: 'var(--primary)', fontWeight: 600, border: 'none', borderRadius: '20px', fontSize: '0.8rem' }}>
                          <i className="bi bi-person me-1"></i>View Profile
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
