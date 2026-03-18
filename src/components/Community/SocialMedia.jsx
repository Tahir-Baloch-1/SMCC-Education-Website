import React from 'react';

const SocialMedia = () => {
  return (
    <section className="social-media">
      <div className="social-pattern"></div>
      <div className="container">
        <div className="social-content">
          <h2>Join the Conversation</h2>
          <p>Follow SMCC on social media for daily tips, live Q&A sessions, and behind-the-scenes content.</p>
          <div className="social-links">
            <a href="#" className="social-item">
              <div className="social-icon">
                <span className="material-symbols-outlined">public</span>
              </div>
              <span>LinkedIn</span>
            </a>
            <a href="#" className="social-item">
              <div className="social-icon">
                <span className="material-symbols-outlined">play_circle</span>
              </div>
              <span>YouTube</span>
            </a>
            <a href="#" className="social-item">
              <div className="social-icon">
                <span className="material-symbols-outlined">alternate_email</span>
              </div>
              <span>Twitter</span>
            </a>
            <a href="#" className="social-item">
              <div className="social-icon">
                <span className="material-symbols-outlined">camera</span>
              </div>
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;