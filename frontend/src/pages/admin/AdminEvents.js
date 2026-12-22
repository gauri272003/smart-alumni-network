import React, { useEffect, useState } from 'react';
import DashboardNavbar from '../../components/DashboardNavbar';
import Sidebar from '../../components/Sidebar';
import API, { SERVER_URL } from '../../utils/api';

const emptyEvent = { title: '', description: '', date: '', time: '', venue: '' };

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyEvent);
  const [eventImg, setEventImg] = useState(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    API.get('/events').then(r => setEvents(r.data)).finally(() => setLoading(false));
  }, []);

  const openCreate = () => { setEditId(null); setFormData(emptyEvent); setEventImg(null); setErr(''); setShowForm(true); };
  const openEdit = (ev) => {
    setEditId(ev._id);
    setFormData({ title: ev.title, description: ev.description, date: ev.date?.slice(0, 10), time: ev.time || '', venue: ev.venue || '' });
    setEventImg(null); setErr(''); setShowForm(true);
  };

  const handleSubmit = async e => {
    e.preventDefault(); setErr(''); setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
      if (eventImg) fd.append('image', eventImg);
      if (editId) {
        const res = await API.put(`/events/${editId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setEvents(prev => prev.map(e => e._id === editId ? res.data : e));
      } else {
        const res = await API.post('/events', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setEvents(prev => [res.data, ...prev]);
      }
      setShowForm(false); setFormData(emptyEvent);
    } catch (e) { setErr(e.response?.data?.message || 'Error saving event'); }
    finally { setSaving(false); }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this event?')) return;
    try { await API.delete(`/events/${id}`); setEvents(prev => prev.filter(e => e._id !== id)); }
    catch { alert('Error deleting event'); }
  };

  return (
    <div>
      <DashboardNavbar />
      <div className="d-flex">
        <div style={{ width: 240, flexShrink: 0 }}><Sidebar /></div>
        <div className="flex-grow-1 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h3 className="section-title mb-0">Manage Events</h3>
            <button className="btn" style={{ background: '#fd7e14', color: 'white', fontWeight: 600, borderRadius: '8px' }} onClick={showForm ? () => setShowForm(false) : openCreate}>
              <i className={`bi bi-${showForm ? 'x' : 'plus-lg'} me-2`}></i>{showForm ? 'Cancel' : 'Add Event'}
            </button>
          </div>

          {showForm && (
            <div className="card border-0 stat-card p-4 mb-4">
              <h5 className="mb-3" style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700 }}>{editId ? 'Edit Event' : 'Create Event'}</h5>
              {err && <div className="alert alert-danger py-2 small">{err}</div>}
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Event Title *</label>
                    <input className="form-control" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Description *</label>
                    <textarea className="form-control" rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Date *</label>
                    <input className="form-control" type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Time</label>
                    <input className="form-control" type="time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Venue</label>
                    <input className="form-control" value={formData.venue} onChange={e => setFormData({ ...formData, venue: e.target.value })} placeholder="Location" />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Event Image</label>
                    <input className="form-control" type="file" accept="image/*" onChange={e => setEventImg(e.target.files[0])} />
                  </div>
                </div>
                <div className="d-flex gap-2 mt-3">
                  <button className="btn" style={{ background: '#fd7e14', color: 'white', fontWeight: 600 }} type="submit" disabled={saving}>
                    {saving ? 'Saving...' : editId ? 'Update Event' : 'Create Event'}
                  </button>
                  <button className="btn btn-outline-secondary" type="button" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {loading ? <div className="text-center py-5"><div className="spinner-border" style={{ color: '#fd7e14' }}></div></div> : events.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-calendar-x fs-1 text-muted"></i>
              <p className="text-muted mt-3">No events yet. Create one!</p>
            </div>
          ) : (
            <div className="row g-3">
              {events.map(ev => {
                const d = new Date(ev.date);
                const isPast = d < new Date();
                return (
                  <div key={ev._id} className="col-md-6 col-lg-4">
                    <div className="event-card card h-100">
                      {ev.image
                        ? <img src={`${SERVER_URL}${ev.image}`} alt={ev.title} style={{ height: 160, objectFit: 'cover' }} />
                        : <div style={{ height: 80, background: 'linear-gradient(135deg,#fd7e14,#c05e0e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="bi bi-calendar-event fs-3 text-white opacity-50"></i>
                          </div>
                      }
                      <div className="card-body">
                        <div className="d-flex gap-3">
                          <div className="event-date-badge flex-shrink-0" style={{ background: '#fd7e14' }}>
                            <div className="day">{d.getDate()}</div>
                            <div className="month">{d.toLocaleString('default', { month: 'short' })}</div>
                          </div>
                          <div className="flex-grow-1">
                            <div className="d-flex align-items-center gap-1 mb-1">
                              <h6 className="mb-0" style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>{ev.title}</h6>
                              <span className={`badge ${isPast ? 'bg-secondary' : 'bg-success'}`} style={{ fontSize: '0.6rem' }}>{isPast ? 'Past' : 'Upcoming'}</span>
                            </div>
                            <p className="text-muted small mb-1">{ev.description?.substring(0, 70)}...</p>
                            {ev.venue && <div className="text-muted small"><i className="bi bi-geo-alt me-1"></i>{ev.venue}</div>}
                          </div>
                        </div>
                      </div>
                      <div className="card-footer bg-transparent border-top d-flex gap-2 py-2">
                        <button className="btn btn-sm btn-outline-primary flex-grow-1" onClick={() => openEdit(ev)}><i className="bi bi-pencil me-1"></i>Edit</button>
                        <button className="btn btn-sm btn-outline-danger flex-grow-1" onClick={() => handleDelete(ev._id)}><i className="bi bi-trash me-1"></i>Delete</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
