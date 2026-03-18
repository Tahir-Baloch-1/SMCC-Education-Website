import React from 'react';

const VisionMission = () => {
  return (
    <section className="vision-mission">
      <div className="container">
        <div className="vision-mission-grid">
          <div className="vision-card">
            <div className="card-icon">
              <span className="material-symbols-outlined">visibility</span>
            </div>
            <h3>Our Vision</h3>
            <p>
              To be a global leader in accessible, high-quality digital education that dismantles barriers and 
              transforms lives through technology. We envision a future where every student possesses the technical 
              prowess to thrive in the digital economy.
            </p>
          </div>
          <div className="mission-card">
            <div className="card-icon">
              <span className="material-symbols-outlined">rocket_launch</span>
            </div>
            <h3>Our Mission</h3>
            <p>
              To empower students with cutting-edge technical skills, a professional mindset, and the practical 
              expertise required to excel in the digital age. We focus on outcome-based learning that translates 
              directly into career success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;