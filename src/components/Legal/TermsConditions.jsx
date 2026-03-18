import React from 'react';

const TermsConditions = () => {
  return (
    <section className="legal-section">
      <div className="container">
        <article className="legal-article">
          <div className="article-header">
            <span className="material-symbols-outlined">gavel</span>
            <h2>Terms and Conditions</h2>
          </div>
          <div className="article-content">
            <p>
              By enrolling in any program at SMCC, you agree to abide by our institutional guidelines 
              and academic code of conduct.
            </p>
            
            <h3>1. Academic Integrity</h3>
            <p>
              Students are expected to maintain the highest standards of honesty. Plagiarism, cheating, 
              or any form of academic dishonesty will result in immediate disciplinary action.
            </p>
            
            <h3>2. Attendance Policy</h3>
            <p>
              Consistent attendance is vital for academic success. Students must maintain at least an 
              85% attendance rate to remain eligible for certain certification exams.
            </p>
            
            <h3>3. Intellectual Property</h3>
            <p>
              All course materials, lectures, and resources provided by SMCC are protected by intellectual 
              property laws. These materials are for personal use only and may not be redistributed without permission.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default TermsConditions;