import React, { useEffect, useState } from 'react';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import PostCard from '../../components/PostCard';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';

export default function StudentPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/posts').then(r => setPosts(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <h3 className="section-title">Alumni Posts</h3>
          <div className="alert mb-4" style={{ background: 'rgba(25,135,84,0.08)', border: '1px solid rgba(25,135,84,0.2)', borderRadius: 12 }}>
            <i className="bi bi-info-circle me-2" style={{ color: '#198754' }}></i>
            You can view posts shared by alumni. Only alumni can create posts.
          </div>
          {loading
            ? <div className="text-center py-5"><div className="spinner-border text-success"></div></div>
            : posts.length === 0
            ? <div className="text-center py-5"><i className="bi bi-newspaper fs-1 text-muted"></i><p className="text-muted mt-3">No posts yet.</p></div>
            : <div style={{ maxWidth: 680 }}>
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
  );
}
