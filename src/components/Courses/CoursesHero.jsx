import React from 'react';

const CoursesHero = () => {
  return (
    <section className="courses-hero">
      <div className="courses-hero-gradient"></div>
      <div className="container">
        <div className="courses-hero-grid">
          <div className="courses-hero-content">
            <span className="hero-badge">Empowering Careers</span>
            <h1>
              Our Professional <br /><span className="text-primary">Training Programs</span>
            </h1>
            <p>
              Industry-leading technical education designed to bridge the gap between learning and employment. 
              Master the tools of tomorrow today.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary btn-large">Get Started</button>
              <button className="btn btn-outline btn-large">Browse Catalog</button>
            </div>
          </div>
          <div className="courses-hero-image">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxn9BoVN9Ph35fqpc81ft9Z_GBq-luhNiV9TGZN7uYrb4Yshji-Q555up1Sb34Yy61PHY2sO1Smw7jZPa3SG3fzo8hlRWFg-Hq0eTLWKGj_BfkG4XiES-R6vZlqvfmguSonNLi1QnxX2OabgXFhxN2A5EmZupmPOdI4_tAc6v6ciqd8OUm2HXWKk2ejFnGRLEdQiooEKlaiQz8buLIb1MYAZdZA3HxVZLrdPJMPBHLRHCFGLTQ4Px26ymLTQmAxxp6mn2RBOLjtw4" 
              alt="Courses"
            />
            <div className="image-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesHero;