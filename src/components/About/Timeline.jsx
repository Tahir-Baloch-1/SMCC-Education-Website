import React from 'react';

const timelineData = [
  {
    year: '2004',
    title: 'The Foundation',
    description: 'SMCC opens its first small center in Ameerpet with 10 students.',
    position: 'left'
  },
  {
    year: '2012',
    title: 'Digital Expansion',
    description: 'Launched our first dedicated Computer Science and Software Engineering laboratory.',
    position: 'right'
  },
  {
    year: '2018',
    title: 'Regional Recognition',
    description: 'Awarded "Best Professional Coaching Center" in Hyderabad Excellence Awards.',
    position: 'left'
  },
  {
    year: '2024',
    title: '20 Years of Impact',
    description: 'Celebrating 15,000+ career placements and global remote work success stories.',
    position: 'right'
  }
];

const Timeline = () => {
  return (
    <section className="timeline-section">
      <div className="container">
        <div className="section-header">
          <h2>A Timeline of Excellence</h2>
          <p>Tracing our path from a local startup to a regional education leader.</p>
        </div>
        <div className="timeline">
          <div className="timeline-line"></div>
          <div className="timeline-items">
            {timelineData.map((item, index) => (
              <div key={index} className={`timeline-item timeline-${item.position}`}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;