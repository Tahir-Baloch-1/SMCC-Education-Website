import React from 'react';

const LegacySection = () => {
  return (
    <section className="legacy-section">
      <div className="container">
        <div className="legacy-grid">
          <div className="legacy-content">
            <h2>Our 20+ Year Legacy</h2>
            <div className="legacy-text">
              <p>
                Founded in the heart of Hyderabad, Students Milestone Coaching Center (SMCC) began with a single mission: 
                to bridge the gap between traditional education and the rapidly evolving tech industry.
              </p>
              <p>
                Over the last two decades, we have transformed from a local tutoring center into a premier digital skills powerhouse. 
                Our alumni work in top-tier global tech firms, lead startups, and excel as independent freelancers worldwide.
              </p>
              <p>
                We pride ourselves on our constant evolution, integrating the latest AI, development, and design methodologies 
                into our curriculum to ensure our students are always ahead of the curve.
              </p>
            </div>
          </div>
          <div className="legacy-stats-grid">
            <div className="legacy-stats-left">
              <div className="stats-box">
                <span className="stats-number">20+</span>
                <span className="stats-label">Years Experience</span>
              </div>
              <div className="stats-image">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtjT1pY4KS5RfkW3NdvnKLpi0xnGtnKHu5xY-5_WGt5hE3AWvPK2psuJ1SIlSW0zh3D1Y48mwjbE0hfI5Xc7yQCmM3QgLCv_w-mPtos27VMURdBqBYGjOhb-hNG0aODRNT5M-jR2Y8Qdd165rfvZcS0Lu7BGdZ2o8L9xVWCAilXYKSOSnX9Grpura_a6wPanxkNJxRwbiaTVmXgxvncfUTxx5dtIbDDFEWKguO6hK2jZTYXTZKup4CQ76EcaR7CK0PqVZBB-HgLBY" 
                  alt="Students collaborating"
                />
              </div>
            </div>
            <div className="legacy-stats-right">
              <div className="stats-image">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2B-jyn5f6Xz363MeAF6XibqDc_FrMe4C1O0DpE9qh7PrMlsTiqIhnMK_7d_W50MKWV6M0QdvPBdw7vfepnFZ3v9OvRJ1BNB8M7FsseN4G9KFZX4On08H7Hhf01ilvN2I4NcRUU3i7bzzAtxZBkQpfM_6IjLjuFuCXTztYTnMLNsFUuLF8cOImlpdSSQg9w749kCxFax1Ah5AaKCAgBh7cjr_hdLuGjUqITolb0iORoq-QKLPmRfBCQ0FFHe3fFJJRlqkoq4PPiXc" 
                  alt="Community"
                />
              </div>
              <div className="stats-box stats-box-primary">
                <span className="stats-number">15K+</span>
                <span className="stats-label">Success Stories</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegacySection;