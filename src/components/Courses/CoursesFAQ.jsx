import React, { useState } from 'react';

const faqs = [
  {
    question: 'What are the prerequisites for these courses?',
    answer: 'Most of our foundational courses require no prior coding experience. However, for advanced programs like AI, a basic understanding of mathematics and logic is recommended.'
  },
  {
    question: 'Do you offer job placement assistance?',
    answer: 'Yes! We have a dedicated career services department that provides resume workshops, mock interviews, and direct connections to our network of hiring partners.'
  },
  {
    question: 'How do I enroll and pay the fees?',
    answer: 'You can click the "Enroll Now" button for any course to submit an inquiry. Our admissions team will reach out to schedule a consultation and discuss payment plans and schedules.'
  },
  {
    question: 'Are the certifications industry-recognized?',
    answer: 'Our certifications are highly valued in the tech ecosystem. We focus on portfolio-based assessment, ensuring your certification is backed by real-world projects you can show to employers.'
  }
];

const CoursesFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section">
      <div className="container">
        <div className="faq-container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Got questions about our programs? We've got answers.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openIndex === index ? 'active' : ''}`}
              >
                <button 
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined">
                    {openIndex === index ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesFAQ;