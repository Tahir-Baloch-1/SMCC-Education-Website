import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-about">
            <div className="footer-logo">
              <div className="logo-icon">
                <span className="material-symbols-outlined">school</span>
              </div>
              <span className="logo-text">SMCC</span>
            </div>
            <p>
              Students Milestone Coaching Center (SMCC) is Hyderabad's premier institute 
              for digital excellence and technical mastery.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                <span className="material-symbols-outlined">share</span>
              </a>
              <a href="#" className="social-link">
                <span className="material-symbols-outlined">camera</span>
              </a>
              <a href="#" className="social-link">
                <span className="material-symbols-outlined">public</span>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Courses</h4>
            <ul>
              <li><Link to="/courses">Web Development</Link></li>
              <li><Link to="/courses">Artificial Intelligence</Link></li>
              <li><Link to="/courses">Freelancing Mastery</Link></li>
              <li><Link to="/courses">Digital Marketing</Link></li>
              <li><Link to="/courses">Graphic Design</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/community">Community</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
              <li><Link to="/portal">Student Portal</Link></li>
              <li><Link to="/legal">Legal Terms</Link></li>
            </ul>
          </div>
    {/* Teacher Section */}
<div className="footer-section">
  <h4>For Teachers</h4>
  <ul>
    <li>
      <Link to="/teacher-login" className="footer-teacher-link">
        <span className="material-symbols-outlined">school</span>
        Faculty Login
      </Link>
    </li>
    <li>
      <a href="#" className="footer-teacher-link">
        <span className="material-symbols-outlined">person_add</span>
        Join as Instructor
      </a>
    </li>
    <li>
      <a href="#" className="footer-teacher-link">
        <span className="material-symbols-outlined">description</span>
        Teaching Resources
      </a>
    </li>
  </ul>
</div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li className="contact-item">
                <span className="material-symbols-outlined">location_on</span>
                <span>A-Block, Digital Hub, Madhapur, Hyderabad, TS 500081</span>
              </li>
              <li className="contact-item">
                <span className="material-symbols-outlined">call</span>
                <span>+91 90000 12345</span>
              </li>
              <li className="contact-item">
                <span className="material-symbols-outlined">mail</span>
                <span>admissions@smcc.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 SMCC - Students Milestone Coaching Center. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/legal">Privacy Policy</Link>
            <Link to="/legal">Terms of Service</Link>
            <Link to="/legal">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;