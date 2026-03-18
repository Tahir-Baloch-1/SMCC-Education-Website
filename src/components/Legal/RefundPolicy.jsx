import React from 'react';

const RefundPolicy = () => {
  return (
    <section className="legal-section">
      <div className="container">
        <article className="legal-article">
          <div className="article-header">
            <span className="material-symbols-outlined">payments</span>
            <h2>Refund Policy</h2>
          </div>
          <div className="article-content">
            <p>
              We understand that circumstances may change. Our refund policy is designed to be fair 
              to both our students and our operational staff.
            </p>
            
            <h3>1. Full Refund Window</h3>
            <p>
              Students may request a 100% refund of tuition fees within the first 7 days of the course 
              commencement, provided they have not accessed more than 10% of the digital materials.
            </p>
            
            <h3>2. Partial Refunds</h3>
            <p>
              After the 7-day window, partial refunds may be considered on a case-by-case basis for 
              medical emergencies or documented personal hardships. Pro-rated deductions based on course 
              progress will apply.
            </p>
            
            <h3>3. Non-Refundable Fees</h3>
            <p>
              Registration fees and administrative processing charges are non-refundable in all circumstances.
            </p>
          </div>
        </article>
        
        <div className="legal-contact">
          <p>Have questions about our legal policies?</p>
          <a href="/contact" className="btn btn-primary">
            <span className="material-symbols-outlined">mail</span>
            Contact Legal Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default RefundPolicy;