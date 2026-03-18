import React from 'react';

const CommunityHero = () => {
  return (
    <section className="community-hero">
      <div className="community-hero-bg">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbKkXDVbONfWwJYG0US8zAprVQLpCXqW13ZmJ2yteutHPt8mSVxBImGkh6asErZCKquu3fw8VNVqTidckmenGRD6Y24-2I18Rl0fYB3o-SzZN6pANlxwE6viKPiEQSrdTiVxtHQmrFUuJyOLCfTA4A8lYBX1pbLEHrLmEcuTbZFetNT2R1766K39hkFNQ_VFoKRkf8VJ9gsnnN2tz_4UvVZg3abUP1-gkI1Wr0WS7Q7WPB8Nh_wfk-2Lm6gCdzEG-BSBzQSVkK1RQ" 
          alt="Community"
        />
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="community-hero-content">
          <span className="hero-badge">Welcome to the Network</span>
          <h1>
            Join a Thriving <span className="text-primary">Tech Community</span>
          </h1>
          <p>
            Connect with industry experts, share knowledge, and accelerate your career growth 
            with the SMCC Student Network.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-large">Get Started Today</button>
            <button className="btn btn-outline btn-large">Explore Members</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityHero;