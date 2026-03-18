import React from 'react';

const ContactInfo = () => {
  return (
    <section className="contact-info">
      <div className="container">
        <div className="info-cards">
          <div className="info-card">
            <div className="info-icon">
              <span className="material-symbols-outlined">phone_in_talk</span>
            </div>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div>
              <h3>Email</h3>
              <p>support@smcc.edu</p>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <span className="material-symbols-outlined">chat</span>
            </div>
            <div>
              <h3>WhatsApp</h3>
              <p>Chat with an Expert</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;