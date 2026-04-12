import React from 'react';
import WebsiteNavbar from '../../components/WebsiteNavbar';
import Footer from '../../components/Footer';

// Placeholder gallery images using gradient placeholders
const galleryAlbums = [
  {
    title: "Alumni Meet 2023",
    year: "2023",
    count: 8,
    images: [
      { src: "/about/alumni1.jpg", label: "Alumni Meet 1" },
      { src: "/about/alumni2.jpg", label: "Alumni Meet 2" },
      { src: "/about/alumni3.jpg", label: "Alumni Meet 3" },
      { src: "/about/banner.jpg", label: "Alumni Meet 4" },
    ],
  },
  {
    title: "Graduation Ceremony",
    year: "2023",
    count: 6,
    images: [
      { src: "/about/img5.jpg", label: "Ceremony 1" },
      { src: "/about/img6.jpg", label: "Ceremony 2" },
      { src: "/about/img7.jpg", label: "Ceremony 3" },
      { src: "/about/img8.jpg", label: "Ceremony 4" },
    ],
  },
  {
    title: "Technical Events",
    year: "2022",
    count: 10,
    images: [
      { src: "/about/img9.jpg", label: "Event 1" },
      { src: "/about/img10.jpg", label: "Event 2" },
      { src: "/about/img11.jpg", label: "Event 3" },
      { src: "/about/img12.jpg", label: "Event 4" },
    ],
  },
];

export function GalleryPage() {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <WebsiteNavbar />
      <div className="page-hero">
        <div className="container">
          <h1>
            <i className="bi bi-images me-2"></i>Gallery
          </h1>
          <p>Memories from alumni meets, events, and campus activities</p>
        </div>
      </div>

      <section className="py-5">
        <div className="container">
          {galleryAlbums.map((album) => (
            <div key={album.title} className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h4
                    style={{
                      fontFamily: "Poppins,sans-serif",
                      fontWeight: 700,
                      color: "var(--primary)",
                      marginBottom: 2,
                    }}
                  >
                    {album.title}
                  </h4>
                  <span className="text-muted small">
                    <i className="bi bi-calendar me-1"></i>
                    {album.year} · {album.count} photos
                  </span>
                </div>
                <button
                  className="btn btn-sm btn-outline-primary"
                  style={{ borderRadius: "20px" }}
                >
                  View All
                </button>
              </div>
              <div className="row g-2">
                {album.images.map((img, i) => (
                  <div
                    key={i}
                    className={`col-${i === 0 ? "6" : "2"} col-md-${i === 0 ? "5" : "2"}`}
                    style={{
                      minWidth: i === 0 ? undefined : "calc(25% - 8px)",
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 12,
                        aspectRatio: i === 0 ? "4/3" : "1",
                        overflow: "hidden",
                        minHeight: 120,
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                        onError={(e) => {
                          e.target.style.background = "#dde3ed";
                          e.target.style.display = "none";
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="text-center py-4">
            <p className="text-muted">
              <i className="bi bi-info-circle me-2"></i>More photos will be
              added soon. Stay tuned!
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export function ContactPage() {
  const contacts = [
    { name: 'Shejal Gopal Kolhe', phone: '9423663689', email: 'kolheshejal5@gmail.com' },
    { name: 'Shrutika Pravin Badode', phone: '7387530253', email: 'badodeshrutika2004@gmail.com' },
    { name: 'Dhanshri Raju Wangal', phone: '9764477586', email: 'wangaldhanshree15@gmail.com' },
    { name: 'Vaishnavi Sanjay Gawande', phone: '9881029626', email: 'vaishnavigawande245@gmail.com' },
    { name: 'Gauri Suresh Kutarmare', phone: '7249039490', email: 'gkutarmare@gmail.com' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <WebsiteNavbar />
      <div className="page-hero">
        <div className="container">
          <h1><i className="bi bi-envelope me-2"></i>Contact Us</h1>
          <p>Reach out to the Alumni Association team for any queries or support</p>
        </div>
      </div>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* Contact persons */}
            <div className="col-md-7">
              <h2 className="section-title">Our Team</h2>
              <div className="row g-3">
                {contacts.map(c => (
                  <div key={c.name} className="col-sm-6">
                    <div className="card border-0 stat-card p-3 h-100">
                      <div className="d-flex align-items-center gap-3 mb-2">
                        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                          {c.name.charAt(0)}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.2 }}>{c.name}</div>
                      </div>
                      <div className="d-flex align-items-center gap-2 text-muted small mb-1">
                        <i className="bi bi-telephone-fill" style={{ color: 'var(--primary)' }}></i>
                        <a href={`tel:${c.phone}`} style={{ color: 'inherit', textDecoration: 'none' }}>{c.phone}</a>
                      </div>
                      <div className="d-flex align-items-center gap-2 text-muted small">
                        <i className="bi bi-envelope-fill" style={{ color: 'var(--accent)' }}></i>
                        <a href={`mailto:${c.email}`} style={{ color: 'inherit', textDecoration: 'none', wordBreak: 'break-all' }}>{c.email}</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* College info + map placeholder */}
            <div className="col-md-5">
              <h2 className="section-title">College Info</h2>
              <div className="card border-0 stat-card p-4">
                <h5 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: 'var(--primary)' }}>
                  Sipna College of Engineering & Technology
                </h5>
                <hr />
                <ul className="list-unstyled" style={{ lineHeight: 2.2 }}>
                  <li><i className="bi bi-geo-alt-fill me-2" style={{ color: 'var(--accent)' }}></i>Amravati, Maharashtra – 444605</li>
                  <li><i className="bi bi-telephone-fill me-2" style={{ color: 'var(--accent)' }}></i>0721-2522341/42</li>
                  <li><i className="bi bi-envelope-fill me-2" style={{ color: 'var(--accent)' }}></i>office@sipnaengg.ac.in</li>
                  <li><i className="bi bi-globe me-2" style={{ color: 'var(--accent)' }}></i>
                    <a href="https://sipnaengg.ac.in" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>sipnaengg.ac.in</a>
                  </li>
                  <li><i className="bi bi-clock-fill me-2" style={{ color: 'var(--accent)' }}></i>Mon – Sat: 9:00 AM – 5:00 PM</li>
                </ul>
                <div style={{ background: 'var(--light-bg)', borderRadius: 8, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--border)' }}>
                  <div className="text-center text-muted">
                    <i className="bi bi-map fs-2"></i>
                    <p className="small mb-0 mt-1">Map view</p>
                    <a href="https://maps.google.com/?q=Sipna+College+Amravati" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary mt-2">Open in Maps</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default GalleryPage;
