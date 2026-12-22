import React, { useEffect, useState } from 'react';
import WebsiteNavbar from '../../components/WebsiteNavbar';
import Footer from '../../components/Footer';
import API, { SERVER_URL } from '../../utils/api';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    API.get('/events').then(r => setEvents(r.data)).finally(() => setLoading(false));
  }, []);

  const now = new Date();
  const filtered = events.filter(e => {
    if (filter === 'upcoming') return new Date(e.date) >= now;
    if (filter === 'past') return new Date(e.date) < now;
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <WebsiteNavbar />
      <div className="page-hero">
        <div className="container">
          <h1><i className="bi bi-calendar-event me-2"></i>Events</h1>
          <p>Stay updated with college events, alumni meets, seminars & workshops</p>
        </div>
      </div>

      <section className="py-5">
        <div className="container">
          <div className="d-flex gap-2 mb-4 flex-wrap">
            {[['all', 'All Events'], ['upcoming', 'Upcoming'], ['past', 'Past Events']].map(([val, label]) => (
              <button key={val} className={`btn btn-sm ${filter === val ? 'btn-primary' : 'btn-outline-primary'}`}
                style={{ borderRadius: '20px' }} onClick={() => setFilter(val)}>{label}</button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-calendar-x fs-1 text-muted"></i>
              <p className="text-muted mt-3">No events found.</p>
            </div>
          ) : (
            <div className="row g-4">
              {filtered.map(ev => {
                const d = new Date(ev.date);
                const isPast = d < now;
                return (
                  <div key={ev._id} className="col-md-6 col-lg-4">
                    <div className="event-card card h-100">
                      {ev.image
                        ? <img src={`${SERVER_URL}${ev.image}`} alt={ev.title} style={{ height: 200, objectFit: 'cover' }} />
                        : <div style={{ height: 120, background: 'linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="bi bi-calendar-event fs-1 text-white opacity-50"></i>
                          </div>
                      }
                      <div className="card-body">
                        <div className="d-flex gap-3 align-items-start">
                          <div className="event-date-badge flex-shrink-0">
                            <div className="day">{d.getDate()}</div>
                            <div className="month">{d.toLocaleString('default', { month: 'short' })}</div>
                            <div style={{ fontSize: '0.65rem', opacity: 0.7 }}>{d.getFullYear()}</div>
                          </div>
                          <div>
                            <div className="d-flex align-items-center gap-2 mb-1">
                              <h6 className="mb-0" style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700 }}>{ev.title}</h6>
                              {isPast
                                ? <span className="badge bg-secondary" style={{ fontSize: '0.65rem' }}>Past</span>
                                : <span className="badge bg-success" style={{ fontSize: '0.65rem' }}>Upcoming</span>
                              }
                            </div>
                            <p className="text-muted small mb-2">{ev.description?.substring(0, 100)}...</p>
                            {ev.time && <div className="text-muted small"><i className="bi bi-clock me-1"></i>{ev.time}</div>}
                            {ev.venue && <div className="text-muted small"><i className="bi bi-geo-alt me-1"></i>{ev.venue}</div>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
