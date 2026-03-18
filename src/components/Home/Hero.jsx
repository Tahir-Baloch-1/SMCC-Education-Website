import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-gradient"></div>
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              <span>Next Batch Starting Soon</span>
            </div>
            <h1 className="hero-title">
              Building the Future of <span className="text-primary">Digital Careers</span>
            </h1>
            <p className="hero-description">
              Master Web Application Development, Artificial Intelligence, and Freelancing 
              with SMCC. Get industry-ready skills from experts.
            </p>
            <div className="hero-buttons">
              <Link to="/signup" className="btn btn-primary btn-large">
                Enroll Now
              </Link>
              <Link to="/courses" className="btn btn-outline btn-large">
                View Courses
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-overlay"></div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFLWEfR5HhRJtrYxS8gdnrE73biQWrDrjl-5JgzJaJe8nP81BvzCVPZqQBKKDb_rxYwUTZJpn9Et6Ynbv0w9mwPMG0nRMEj57Qsz2MXdagKDsdaKEkwRL3ueHZJB_KqFCW67qnLMahx_eNWv15-su9QvyKw73D4-IEGTy9i_Js-rRs8FyrdF4cKKTXnqBK-JOCIlYJtpVubkMbA4dADGDGPSWqtdRgPZoaDY3OrXtDA0tOIUnnUyEewC3jWo8l56KUHnvFUZ3-i2U" 
                alt="Cybersecurity and Coding UI"
                className="hero-image"
              />
            </div>
            <div className="hero-stats-card">
              <div className="stats-icon">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <div className="stats-label">Success Rate</div>
                <div className="stats-value">98% Placement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;