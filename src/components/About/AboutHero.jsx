import React from 'react';

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-image">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA51SqH3PyD-hisRpySDcp5rpv_4PRaCAZqI7tsX7hVH7pTevT_NHczLU5bW4ECsQleQcq90rU5fAE-GOV9gYmF8wLvvnrnJwo0PPjvRwqd5uTYeVPjNJYK-_i50_MKQoiVbBVpcKKDxTHZiKJVdi6B8oboT5Y7NbU2rUr9IK_oJOkKVOqY-6qsSP0YzT5Vj2FrPvGGOj1bc_RW-bc0TDj3Tn49DvOmmnO4g_DKbuR3ZKmbB5mSbYyNpbSBaaBVAjzb6ZRtKf4e0Fk" 
          alt="About Hero"
        />
        <div className="about-hero-overlay"></div>
      </div>
      <div className="about-hero-content">
        <div className="container">
          <span className="about-hero-badge">Our Journey</span>
          <h1>Empowering Students <br/> Since 2004</h1>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;