import React from 'react';

const PrivacyPolicy = () => {
  return (
    <section className="legal-section">
      <div className="container">
        <article className="legal-article">
          <div className="article-header">
            <span className="material-symbols-outlined">verified_user</span>
            <h2>Privacy Policy</h2>
          </div>
          <div className="article-content">
            <p>
              At Students Milestone Coaching Center (SMCC), your privacy is our priority. 
              We are committed to protecting the personal information you share with us. 
              This policy outlines how we collect, use, and safeguard your data.
            </p>
            
            <h3>1. Information Collection</h3>
            <p>
              We collect personal information such as your name, contact details, academic history, 
              and payment information during the enrollment process. This data is essential for 
              providing our educational services and maintaining academic records.
            </p>
            
            <h3>2. Data Usage</h3>
            <p>
              Your information is used solely for academic purposes, including course scheduling, 
              progress tracking, and providing personalized feedback. We do not sell or lease your 
              personal data to third-party marketing agencies.
            </p>
            
            <h3>3. Security Measures</h3>
            <p>
              We implement industry-standard encryption and security protocols to ensure your data 
              remains confidential and protected from unauthorized access.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default PrivacyPolicy;