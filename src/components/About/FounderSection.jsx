import React from 'react';

const FounderSection = () => {
  return (
    <section className="founder-section">
      <div className="container">
        <div className="founder-card">
          <div className="founder-image">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAafWJwwxFs73zXkjsBKTdR6axpYxtoKe4xHhaztLEP3R-D3_SPZM66-OQmvENRUV_ZGTdAuGXSxvStMNnKo28pMET6pnBb97EesCILUHdFHNVqgRqgPERzWgoRhJlvIQVFv-5iLLFDy32lX4PXJsI2KJocXDbfrGhYsHN7vlL-sDIjqH4ZrNQWX6ITNNNv9kMGHwO5XcCiyhx7cJPyVtHOYPc-9pw8xlmwiPbPU2n4YKG6_o-Z87HamwIJbh8YEiNoAWIuDuPCdPE" 
              alt="Founder"
            />
          </div>
          <div className="founder-content">
            <span className="material-symbols-outlined quote-icon">format_quote</span>
            <h3>
              "Education is not just about learning code; it's about unlocking the potential to build the future. 
              At SMCC, we don't just teach—we mentor architects of the digital world."
            </h3>
            <div className="founder-info">
              <h4>Dr. R. Praveen Kumar</h4>
              <p>Founder & CEO, SMCC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;