import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import PostCard from '../../components/PostCard';
import { useAuth } from '../../context/AuthContext';
import API, { SERVER_URL } from '../../utils/api';

export default function ViewUserProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const apiBase = user?.role === 'admin' ? '/admin' : user?.role === 'student' ? '/students' : '/alumni';

  useEffect(() => {
    API.get(`${apiBase}/user/${id}`)
      .then(r => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}><div className="spinner-border text-primary"></div></div>;
  if (!data) return <div className="p-4 text-muted">User not found.</div>;

  const { user: u, posts } = data;
  const avatarSrc = u.profilePhoto ? `${SERVER_URL}${u.profilePhoto}` : null;
  const roleColor = { alumni: 'var(--primary)', student: '#198754', admin: '#dc3545' };

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1">
          <div className="profile-cover"></div>
          <div className="profile-avatar-wrap d-flex align-items-end gap-3 mb-3">
            {avatarSrc
              ? <img src={avatarSrc} alt="avatar" className="profile-avatar" />
              : <div className="profile-avatar d-flex align-items-center justify-content-center" style={{ background: roleColor[u.role], color: 'white', fontSize: '2.5rem', fontWeight: 700 }}>{u.fullName?.charAt(0)}</div>
            }
            <div className="pb-2">
              <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, margin: 0 }}>{u.fullName}</h4>
              <span className="badge" style={{ background: roleColor[u.role] }}>{u.role}</span>
              <span className="ms-2 text-muted small">{u.branch} | {u.batchFrom}–{u.batchTo}</span>
            </div>
          </div>

          <div className="px-4 pb-5">
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card border-0 stat-card p-4">
                  <h5 className="section-title">Profile Info</h5>
                  <ul className="list-unstyled mt-3" style={{ lineHeight: 2.1, fontSize: '0.88rem' }}>
                    <li><i className="bi bi-person me-2" style={{ color: 'var(--primary)' }}></i><strong>Name:</strong> {u.fullName}</li>
                    <li><i className="bi bi-diagram-3 me-2" style={{ color: 'var(--primary)' }}></i><strong>Branch:</strong> {u.branch}</li>
                    <li><i className="bi bi-calendar me-2" style={{ color: 'var(--primary)' }}></i><strong>Batch:</strong> {u.batchFrom}–{u.batchTo}</li>
                    <li><i className="bi bi-briefcase me-2" style={{ color: 'var(--primary)' }}></i><strong>Profile:</strong> {u.currentWorkingProfile || 'N/A'}</li>
                    <li><i className="bi bi-building me-2" style={{ color: 'var(--primary)' }}></i><strong>College:</strong> {u.college}</li>
                  </ul>
                </div>
              </div>

              <div className="col-md-8">
                <h5 className="section-title">Recent Posts ({posts.length})</h5>
                {posts.length === 0
                  ? <div className="text-center py-4 text-muted"><i className="bi bi-newspaper fs-2"></i><p className="mt-2">No posts yet.</p></div>
                  : <div style={{ maxWidth: 640 }}>
                      {posts.map(post => (
                        <PostCard key={post._id} post={post}
                          onDelete={() => {}} onEdit={() => {}}
                          currentUserId={user?._id} currentRole={user?.role} />
                      ))}
                    </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
