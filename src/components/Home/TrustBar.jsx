import React from 'react';

const TrustBar = () => {
  return (
    <section className="trust-bar">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-item">
            <span className="material-symbols-outlined">history_edu</span>
            <div>
              <p className="trust-title">20+ Years</p>
              <p className="trust-subtitle">Educational Legacy</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="material-symbols-outlined">location_on</span>
            <div>
              <p className="trust-title">Hyderabad</p>
              <p className="trust-subtitle">Recognized Institute</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="material-symbols-outlined">verified_user</span>
            <div>
              <p className="trust-title">Industry-Relevant</p>
              <p className="trust-subtitle">Professional Certification</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;