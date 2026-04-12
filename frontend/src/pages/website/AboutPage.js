import React from 'react';
import WebsiteNavbar from '../../components/WebsiteNavbar';
import Footer from '../../components/Footer';

const objectives = [
  'Foster lifelong relationships between alumni and the institution.',
  'Create a professional network for career growth and mentorship.',
  'Encourage alumni to contribute to the development of the college.',
  'Facilitate knowledge exchange between industry and academia.',
  'Organize reunions, seminars, and events for the alumni community.',
  'Support student development through alumni mentorship programs.',
];

const branches = [
  { name: 'Computer Science & Engineering', code: 'CSE', icon: 'bi-cpu' },
  { name: 'Information Technology', code: 'IT', icon: 'bi-hdd-network' },
  { name: 'Electronics & Telecom Engineering', code: 'ETE', icon: 'bi-broadcast' },
  { name: 'Civil Engineering', code: 'CIVIL', icon: 'bi-building' },
  { name: 'Mechanical Engineering', code: 'MECH', icon: 'bi-gear' },
  { name: 'AI & Data Science', code: 'AIDS', icon: 'bi-robot' },
  { name: 'MBA (Business Administration)', code: 'MBA', icon: 'bi-briefcase' },
  { name: 'Applied Science & Humanities', code: 'ASH', icon: 'bi-book' },
];

export default function AboutPage() {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <WebsiteNavbar />

      <div className="page-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>
            Learn more about Sipna College of Engineering & Technology and its
            Alumni Association
          </p>
        </div>
      </div>

      <section className="py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-md-7">
              <h2 className="section-title">
                Sipna College of Engineering & Technology
              </h2>
              <p className="text-muted" style={{ lineHeight: 1.9 }}>
                Sipna College of Engineering & Technology (SCET), Amravati, is a
                premier engineering institution in Maharashtra. Established with
                a vision to nurture technical excellence, SCET is affiliated
                with Sant Gadge Baba Amravati University (SGBAU) and approved by
                AICTE, New Delhi.
              </p>
              <p className="text-muted" style={{ lineHeight: 1.9 }}>
                The institution is accredited by NAAC with Grade 'A+' and all
                its engineering programs have received NBA accreditation. SCET
                is known for its highly qualified faculty, state-of-the-art
                infrastructure, and strong industry connections.
              </p>
              <p className="text-muted" style={{ lineHeight: 1.9 }}>
                Over the years, SCET has produced thousands of successful
                engineers, entrepreneurs, and professionals who have made
                significant contributions to the technology sector, civil
                services, and beyond.
              </p>
            </div>
            <div className="col-md-5">
              <div className="row g-3">
                {[
                  ["NAAC A+", "Accreditation"],
                  ["NBA", "All Branches Accredited"],
                  ["SGBAU", "University Affiliated"],
                  ["AICTE", "Approved"],
                ].map(([val, label]) => (
                  <div key={label} className="col-6">
                    <div
                      className="text-center p-3 rounded-3 stat-card"
                      style={{ background: "var(--primary)" }}
                    >
                      <div
                        style={{
                          color: "var(--accent)",
                          fontWeight: 900,
                          fontSize: "1.5rem",
                          fontFamily: "Merriweather,serif",
                        }}
                      >
                        {val}
                      </div>
                      <div
                        style={{
                          color: "rgba(255,255,255,0.8)",
                          fontSize: "0.8rem",
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Association */}
      <section className="py-5" style={{ background: "var(--light-bg)" }}>
        <div className="container">
          <div className="row g-5">
            <div className="col-md-6">
              <h2 className="section-title">Alumni Association</h2>
              <p className="text-muted" style={{ lineHeight: 1.9 }}>
                The Sipna Alumni Association is dedicated to building a strong,
                supportive community of SCET graduates. It serves as a link
                between the institution and its alumni, facilitating networking,
                mentorship, and collaboration.
              </p>
              <h5
                className="mt-4 mb-3"
                style={{
                  fontFamily: "Poppins,sans-serif",
                  color: "var(--primary)",
                }}
              >
                Our Objectives
              </h5>
              <ul className="list-unstyled">
                {objectives.map((obj, i) => (
                  <li key={i} className="d-flex align-items-start gap-2 mb-2">
                    <i
                      className="bi bi-check-circle-fill mt-1 flex-shrink-0"
                      style={{ color: "var(--accent)" }}
                    ></i>
                    <span
                      className="text-muted"
                      style={{ fontSize: "0.9rem", lineHeight: 1.7 }}
                    >
                      {obj}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-md-6">
              <h5
                className="mb-4"
                style={{
                  fontFamily: "Poppins,sans-serif",
                  color: "var(--primary)",
                }}
              >
                Departments
              </h5>
              <div className="row g-2">
                {branches.map((b) => (
                  <div key={b.code} className="col-6">
                    <div
                      className="d-flex align-items-center gap-2 p-2 rounded-2"
                      style={{
                        background: "white",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(26,60,107,0.1)",
                          borderRadius: "6px",
                          width: 34,
                          height: 34,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <i
                          className={`bi ${b.icon}`}
                          style={{ color: "var(--primary)" }}
                        ></i>
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: "var(--primary)",
                          }}
                        >
                          {b.code}
                        </div>
                        <div
                          style={{
                            fontSize: "0.68rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.2,
                          }}
                        >
                          {b.name}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div
                className="p-4 h-100 rounded-3"
                style={{ background: "var(--primary)", color: "white" }}
              >
                <i
                  className="bi bi-eye-fill fs-1 mb-3"
                  style={{ color: "var(--accent)" }}
                ></i>
                <h4 style={{ fontFamily: "Merriweather,serif" }}>Our Vision</h4>
                <p style={{ opacity: 0.85, lineHeight: 1.9 }}>
                  To provide quality professional education and conducive
                  environment to students to emerge as a model proficient
                  institute.{" "}
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div
                className="p-4 h-100 rounded-3"
                style={{
                  background: "var(--accent)",
                  color: "var(--primary-dark)",
                }}
              >
                <i className="bi bi-bullseye fs-1 mb-3"></i>
                <h4 style={{ fontFamily: "Merriweather,serif" }}>
                  Our Mission
                </h4>
                <p style={{ opacity: 0.85, lineHeight: 1.9 }}>
                  • To create scholarly and vibrant environment for professional
                  excellence.
                  <br /> • To contribute to advancement of knowledge in basic
                  and applied areas of engineering and technology.
                  <br /> • To be an institute of choice in the region by
                  developing, managing and transferring contemporary
                  technologies. <br />• To build mutually valuable terms with
                  industry, society and alumni.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
