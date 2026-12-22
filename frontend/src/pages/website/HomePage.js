import React, { useEffect, useState } from 'react';
import WebsiteNavbar from '../../components/WebsiteNavbar';
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';
import API, { SERVER_URL } from '../../utils/api';

const carouselSlides = [
  { bg: 'linear-gradient(135deg,#1a3c6b 0%,#2756a0 100%)', title: 'Welcome to Sipna Alumni Portal', sub: 'Connecting Graduates, Empowering Futures — SCET Amravati' },
  { bg: 'linear-gradient(135deg,#0f2447 0%,#1a3c6b 100%)', title: 'Network with Alumni Worldwide', sub: 'Search, Connect & Collaborate with SCET Alumni across Industries' },
  { bg: 'linear-gradient(135deg,#1a3c6b 0%,#f0a500 100%)', title: 'Stay Updated with Events', sub: 'Reunions, Seminars, Workshops & More — All in One Place' },
];

const testimonials = [
  { name: 'Rahul Deshmukh', batch: '2018', branch: 'CSE', text: 'The alumni portal has been a great platform to stay connected with my college friends and juniors.', avatar: 'RD' },
  { name: 'Priya Kulkarni', batch: '2020', branch: 'IT', text: 'I found amazing job opportunities through the portal. The alumni network is very supportive!', avatar: 'PK' },
  { name: 'Amit Wankhade', batch: '2016', branch: 'Mechanical', text: 'Being part of this community has helped me give back to my alma mater by mentoring students.', avatar: 'AW' },
];

const features = [
  { icon: 'bi-people-fill', title: 'Alumni Network', desc: 'Connect with thousands of SCET graduates across India and the world.' },
  { icon: 'bi-briefcase-fill', title: 'Job Opportunities', desc: 'Share and discover career opportunities posted by fellow alumni.' },
  { icon: 'bi-calendar-event-fill', title: 'Events & Reunions', desc: 'Stay informed about upcoming college events, reunions, and workshops.' },
  { icon: 'bi-chat-square-text-fill', title: 'Knowledge Sharing', desc: 'Post updates, share experiences and help guide the next generation.' },
  { icon: 'bi-search', title: 'Alumni Directory', desc: 'Search and find alumni by name, branch, or batch year easily.' },
  { icon: 'bi-house-fill', title: 'PG & Housing', desc: 'Find or share PG room availability and accommodation near campus.' },
];

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({ totalAlumni: 0, totalStudents: 0, totalEvents: 0 });
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    API.get('/events/upcoming').then(r => setEvents(r.data)).catch(() => {});
    // Public stats from events endpoint
    API.get('/events').then(r => setStats(prev => ({ ...prev, totalEvents: r.data.length }))).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveSlide(s => (s + 1) % carouselSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <WebsiteNavbar />

      {/* Carousel */}
      {/* Carousel */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/images/slider2.jpg"
              className="d-block w-100"
              alt="Slide 1"
              style={{ height: 480, objectFit: "cover" }}
            />
          </div>
          <div className="carousel-item">
            <img
              src="/images/slider1.jpg"
              className="d-block w-100"
              alt="Slide 2"
              style={{ height: 480, objectFit: "cover" }}
            />
          </div>
          <div className="carousel-item">
            <img
              src="/images/11.jpg"
              className="d-block w-100"
              alt="Slide 3"
              style={{ height: 480, objectFit: "cover" }}
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Stats bar */}
      <div
        style={{
          background: "var(--primary)",
          color: "white",
          padding: "20px 0",
        }}
      >
        <div className="container">
          <div className="row text-center g-3">
            {[
              {
                icon: "bi-people-fill",
                val: "500+",
                label: "Registered Alumni",
              },
              {
                icon: "bi-mortarboard-fill",
                val: "200+",
                label: "Active Students",
              },
              {
                icon: "bi-calendar-event-fill",
                val: events.length + "+",
                label: "Events Held",
              },
              { icon: "bi-building", val: "8+", label: "Branches" },
            ].map((s, i) => (
              <div key={i} className="col-6 col-md-3">
                <i
                  className={`bi ${s.icon} fs-2 mb-1`}
                  style={{ color: "var(--accent)" }}
                ></i>
                <div
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 900,
                    fontFamily: "Merriweather,serif",
                  }}
                >
                  {s.val}
                </div>
                <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-md-6">
              <h2 className="section-title">About Sipna Alumni Association</h2>
              <p className="text-muted" style={{ lineHeight: 1.9 }}>
                The Alumni Association of Sipna College of Engineering &
                Technology, Amravati is a vibrant community of graduates who
                have gone on to achieve great things across industries
                worldwide.
              </p>
              <p className="text-muted" style={{ lineHeight: 1.9 }}>
                Our portal serves as a digital bridge between the institution
                and its graduates, fostering lifelong connections, knowledge
                exchange, mentorship, and collaborative opportunities.
              </p>
              <div className="row g-3 mt-2">
                {[
                  "NAAC A+ Accredited",
                  "NBA All Branches",
                  "Industry Partnerships",
                  "Placement Support",
                ].map((item) => (
                  <div key={item} className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i
                        className="bi bi-check-circle-fill"
                        style={{ color: "var(--accent)" }}
                      ></i>
                      <span style={{ fontSize: "0.88rem", fontWeight: 500 }}>
                        {item}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="btn mt-4"
                style={{
                  background: "var(--primary)",
                  color: "white",
                  borderRadius: "8px",
                  fontWeight: 600,
                }}
              >
                Learn More <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </div>
            <div className="col-md-6">
              <div className="row g-3">
                {features.slice(0, 4).map((f) => (
                  <div key={f.title} className="col-6">
                    <div className="card border-0 h-100 p-3 stat-card">
                      <i
                        className={`bi ${f.icon} fs-2 mb-2`}
                        style={{ color: "var(--primary)" }}
                      ></i>
                      <h6
                        style={{
                          fontFamily: "Poppins,sans-serif",
                          fontWeight: 700,
                        }}
                      >
                        {f.title}
                      </h6>
                      <p className="text-muted small mb-0">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5" style={{ background: "var(--primary-dark)" }}>
        <div className="container">
          <div className="text-center text-white mb-5">
            <h2 style={{ fontFamily: "Merriweather,serif" }}>
              Portal Features
            </h2>
            <p style={{ opacity: 0.7 }}>
              Everything you need to stay connected with your alma mater
            </p>
          </div>
          <div className="row g-4">
            {features.map((f) => (
              <div key={f.title} className="col-md-4 col-sm-6">
                <div
                  className="text-center text-white p-4"
                  style={{
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    style={{
                      background: "var(--accent)",
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                      fontSize: "1.5rem",
                      color: "var(--primary-dark)",
                    }}
                  >
                    <i className={`bi ${f.icon}`}></i>
                  </div>
                  <h5
                    style={{
                      fontFamily: "Poppins,sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    {f.title}
                  </h5>
                  <p
                    style={{
                      opacity: 0.7,
                      fontSize: "0.88rem",
                      marginBottom: 0,
                    }}
                  >
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {events.length > 0 && (
        <section className="py-5">
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="section-title mb-0">Upcoming Events</h2>
              <Link to="/events" className="btn btn-sm btn-outline-primary">
                View All
              </Link>
            </div>
            <div className="row g-3">
              {events.slice(0, 3).map((ev) => {
                const d = new Date(ev.date);
                return (
                  <div key={ev._id} className="col-md-4">
                    <div className="event-card card h-100">
                      {ev.image && (
                        <img
                          src={`${SERVER_URL}${ev.image}`}
                          alt={ev.title}
                          style={{ height: 180, objectFit: "cover" }}
                        />
                      )}
                      <div className="card-body d-flex gap-3">
                        <div className="event-date-badge flex-shrink-0">
                          <div className="day">{d.getDate()}</div>
                          <div className="month">
                            {d.toLocaleString("default", { month: "short" })}
                          </div>
                        </div>
                        <div>
                          <h6
                            style={{
                              fontFamily: "Poppins,sans-serif",
                              fontWeight: 700,
                            }}
                          >
                            {ev.title}
                          </h6>
                          <p className="text-muted small mb-1">
                            {ev.description?.substring(0, 80)}...
                          </p>
                          {ev.venue && (
                            <span className="badge bg-light text-dark">
                              <i className="bi bi-geo-alt me-1"></i>
                              {ev.venue}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-5" style={{ background: "var(--light-bg)" }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title d-inline-block">Alumni Speak</h2>
          </div>
          <div className="row g-4">
            {testimonials.map((t) => (
              <div key={t.name} className="col-md-4">
                <div className="card border-0 p-4 h-100 stat-card">
                  <div className="d-flex gap-3 align-items-center mb-3">
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: "50%",
                        background: "var(--primary)",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                      }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700 }}>{t.name}</div>
                      <div className="text-muted small">
                        Batch {t.batch} | {t.branch}
                      </div>
                    </div>
                  </div>
                  <p
                    className="text-muted"
                    style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.8,
                      fontStyle: "italic",
                    }}
                  >
                    "{t.text}"
                  </p>
                  <div>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <i
                        key={s}
                        className="bi bi-star-fill"
                        style={{ color: "var(--accent)", fontSize: "0.8rem" }}
                      ></i>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-5 text-white text-center"
        style={{
          background:
            "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
        }}
      >
        <div className="container">
          <h2 style={{ fontFamily: "Merriweather,serif" }}>
            Ready to Join the Community?
          </h2>
          <p style={{ opacity: 0.85, fontSize: "1.05rem" }}>
            Be a part of the growing Sipna Alumni network today.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap mt-4">
            <Link
              to="/alumni/register"
              className="btn btn-lg"
              style={{
                background: "var(--accent)",
                color: "var(--primary-dark)",
                fontWeight: 700,
                borderRadius: "8px",
              }}
            >
              <i className="bi bi-person-plus me-2"></i>Register as Alumni
            </Link>
            <Link
              to="/student/register"
              className="btn btn-lg btn-outline-light"
              style={{ borderRadius: "8px" }}
            >
              <i className="bi bi-mortarboard me-2"></i>Register as Student
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
