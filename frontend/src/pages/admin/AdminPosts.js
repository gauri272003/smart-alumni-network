import React, { useEffect, useState } from 'react';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import PostCard from '../../components/PostCard';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';

const categories = ['Job', 'Event', 'PG Room', 'General', 'Announcement', 'Other'];

export default function AdminPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', description: '', category: 'Announcement' });
  const [postImg, setPostImg] = useState(null);
  const [creating, setCreating] = useState(false);
  const [createErr, setCreateErr] = useState('');

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await API.get('/posts', { params: { filter } });
      setPosts(res.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadPosts(); }, [filter]);

  const handleCreate = async e => {
    e.preventDefault(); setCreateErr(''); setCreating(true);
    try {
      const fd = new FormData();
      Object.entries(newPost).forEach(([k, v]) => fd.append(k, v));
      if (postImg) fd.append('image', postImg);
      const res = await API.post('/posts', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setPosts(prev => [res.data, ...prev]);
      setNewPost({ title: '', description: '', category: 'Announcement' });
      setPostImg(null); setShowCreate(false);
    } catch (err) { setCreateErr(err.response?.data?.message || 'Failed'); }
    finally { setCreating(false); }
  };

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
            <h3 className="section-title mb-0">Posts Management</h3>
            <button className="btn" style={{ background: '#6f42c1', color: 'white', fontWeight: 600, borderRadius: '8px' }} onClick={() => setShowCreate(!showCreate)}>
              <i className={`bi bi-${showCreate ? 'x' : 'plus-lg'} me-2`}></i>{showCreate ? 'Cancel' : 'Create Post'}
            </button>
          </div>

          {showCreate && (
            <div className="card border-0 stat-card p-4 mb-4">
              <h5 className="mb-3" style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700 }}>Create New Post</h5>
              {createErr && <div className="alert alert-danger py-2 small">{createErr}</div>}
              <form onSubmit={handleCreate}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Title *</label>
                  <input className="form-control" value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Description *</label>
                  <textarea className="form-control" rows={4} value={newPost.description} onChange={e => setNewPost({ ...newPost, description: e.target.value })} required />
                </div>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Category</label>
                    <select className="form-select" value={newPost.category} onChange={e => setNewPost({ ...newPost, category: e.target.value })}>
                      {categories.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="col-md-8">
                    <label className="form-label small fw-semibold">Image (optional)</label>
                    <input className="form-control" type="file" accept="image/*" onChange={e => setPostImg(e.target.files[0])} />
                  </div>
                </div>
                <div className="d-flex gap-2 mt-3">
                  <button className="btn" style={{ background: '#6f42c1', color: 'white', fontWeight: 600 }} type="submit" disabled={creating}>
                    {creating ? 'Posting...' : <><i className="bi bi-send me-1"></i>Post</>}
                  </button>
                  <button className="btn btn-outline-secondary" type="button" onClick={() => setShowCreate(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="d-flex gap-2 mb-4">
            {[['all', 'All Posts'], ['own', 'My Posts']].map(([val, label]) => (
              <button key={val} className={`btn btn-sm ${filter === val ? 'btn-primary' : 'btn-outline-primary'}`}
                style={{ borderRadius: '20px' }} onClick={() => setFilter(val)}>{label}</button>
            ))}
          </div>

          {loading
            ? <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            : posts.length === 0
            ? <div className="text-center py-5"><i className="bi bi-newspaper fs-1 text-muted"></i><p className="text-muted mt-3">No posts.</p></div>
            : <div style={{ maxWidth: 680 }}>
                {posts.map(post => (
                  <PostCard key={post._id} post={post}
                    onDelete={id => setPosts(prev => prev.filter(p => p._id !== id))}
                    onEdit={updated => setPosts(prev => prev.map(p => p._id === updated._id ? updated : p))}
                    currentUserId={user?._id} currentRole={user?.role} />
                ))}
              </div>
          }
        </div>
      </div>
    </div>
  );
}
