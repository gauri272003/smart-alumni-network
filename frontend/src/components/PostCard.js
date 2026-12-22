import React, { useState } from 'react';
import API, { SERVER_URL } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const categoryColors = {
  Job: '#0d6efd', Event: '#6f42c1', 'PG Room': '#fd7e14',
  General: '#198754', Announcement: '#dc3545', Other: '#6c757d'
};

function timeAgo(date) {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function PostCard({ post, onDelete, onEdit, currentUserId, currentRole }) {
  const [showEdit, setShowEdit] = useState(false);
  const [editData, setEditData] = useState({ title: post.title, description: post.description, category: post.category });
  const [editImg, setEditImg] = useState(null);
  const [loading, setLoading] = useState(false);

  const canModify = (post.author?._id === currentUserId) || currentRole === 'admin';
  const avatarSrc = post.author?.profilePhoto ? `${SERVER_URL}${post.author.profilePhoto}` : null;

  const viewProfileLink = currentRole === 'admin'
    ? `/admin/user/${post.author?._id}`
    : currentRole === 'student'
    ? `/student/user/${post.author?._id}`
    : `/alumni/user/${post.author?._id}`;

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await API.delete(`/posts/${post._id}`);
      onDelete(post._id);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(editData).forEach(([k, v]) => formData.append(k, v));
      if (editImg) formData.append('image', editImg);
      const res = await API.put(`/posts/${post._id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      onEdit(res.data);
      setShowEdit(false);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
    finally { setLoading(false); }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        {avatarSrc
          ? <img src={avatarSrc} alt="avatar" className="post-avatar" />
          : <div className="post-avatar avatar-placeholder d-flex align-items-center justify-content-center" style={{background:'var(--primary)',color:'white',fontWeight:700}}>
              {post.author?.fullName?.charAt(0)}
            </div>
        }
        <div className="flex-grow-1">
          <Link to={viewProfileLink} style={{textDecoration:'none'}}>
            <div className="post-author-name">{post.author?.fullName}</div>
          </Link>
          <div className="post-meta">
            {post.author?.branch} • Batch {post.author?.batchFrom}–{post.author?.batchTo}
            <span className="ms-2 badge" style={{background: post.author?.role==='admin' ? '#dc3545' : 'var(--primary)',fontSize:'0.65rem'}}>
              {post.author?.role}
            </span>
          </div>
          <div className="post-meta">{timeAgo(post.createdAt)}</div>
        </div>
        <span className="category-badge" style={{background: categoryColors[post.category] || '#6c757d', color:'white'}}>
          {post.category}
        </span>
      </div>

      <div className="post-body">
        <div className="post-title">{post.title}</div>
        <div className="post-desc">{post.description}</div>
      </div>

      {post.image && (
        <img src={`${SERVER_URL}${post.image}`} alt="post" className="post-image" />
      )}

      {canModify && (
        <div className="post-actions">
          <button className="btn btn-sm btn-outline-primary" onClick={() => setShowEdit(!showEdit)}>
            <i className="bi bi-pencil me-1"></i>Edit
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
            <i className="bi bi-trash me-1"></i>Delete
          </button>
        </div>
      )}

      {showEdit && (
        <div className="p-3 border-top" style={{background:'#f8f9fa'}}>
          <form onSubmit={handleEditSubmit}>
            <input className="form-control form-control-sm mb-2" value={editData.title}
              onChange={e => setEditData({...editData, title: e.target.value})} placeholder="Title" required />
            <textarea className="form-control form-control-sm mb-2" rows={3} value={editData.description}
              onChange={e => setEditData({...editData, description: e.target.value})} placeholder="Description" required />
            <select className="form-select form-select-sm mb-2" value={editData.category}
              onChange={e => setEditData({...editData, category: e.target.value})}>
              {['Job','Event','PG Room','General','Announcement','Other'].map(c => <option key={c}>{c}</option>)}
            </select>
            <input type="file" className="form-control form-control-sm mb-2" accept="image/*"
              onChange={e => setEditImg(e.target.files[0])} />
            <div className="d-flex gap-2">
              <button className="btn btn-sm btn-primary" type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </button>
              <button className="btn btn-sm btn-secondary" type="button" onClick={() => setShowEdit(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
