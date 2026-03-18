import React from 'react';
import { Link } from 'react-router-dom';

const FinalCTA = () => {
  return (
    <section className="final-cta">
      <div className="container">
        <div className="cta-card">
          <div className="cta-pattern"></div>
          <div className="cta-content">
            <h2>Start Your Digital Career Today</h2>
            <p>Don't wait for the future. Build it. Enroll in our industry-leading courses and become a tech professional.</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn btn-white btn-large">
                Enroll Now
              </Link>
              <Link to="/contact" className="btn btn-outline-white btn-large">
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;