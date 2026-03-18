import React from 'react';

const stories = [
  {
    id: 1,
    name: 'Alex Rivera',
    role: 'Senior Developer @ Google',
    content: '"The mentorship at SMCC was the catalyst for my career shift. I went from zero coding knowledge to a senior role in under 18 months."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDriQRIPT-ee3gv4PEbNFfr4lYpAiQcJObO0wJO6-W3kIx_bmuIhr8nQKfNGYHexgrtjIGw0Pmdbz6_AOshZ__Zo4MWBnLNpTUU5qDpVmabg611UqDj5EQ68lHxkwRmqxZsH2DAFNbseCkefB0gI-5DhV9CHueYzw7v3JDSve5-1nbgHJ-RbKDu9sdtD_eZhcrtxI2CFHnWoY60sRbHlxr2mQ7nF7ph81hStRIQUQGClFg5TYL3GWKpVG2yQ1TJ8n5uSuIisyplcBA'
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'AI Research Engineer',
    content: '"Transitions are hard, but SMCC made it feel like a guided adventure. The AI engineering bootcamp was world-class and industry-aligned."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOLk0Fq89oZ-AcNJbOprsUPGE6p7x1TlpHoJer7r-OQwC-r7OOmzot2KPCaMigqc7NVuloYxaiTL5c8H1yx3kgCZi4QIeLzUDUSu7fYqjpiXkLdJnvExGG1DeJJzLG66zVyCtbcJg4USBES_SKjqvmJO7ng7e6Iq16EN1NnSk7W6fEKeAzERwnMu5msO_J1kw_SBj_f_iwvbTDoPzsNLfrcxE16J3duGv2IBpZFZrM3BZTo6kv1AIBxHqAsaYSMGRRgPhjL2CBBPs'
  },
  {
    id: 3,
    name: 'James Wilson',
    role: 'Top-Rated Freelancer',
    content: '"Beyond technical skills, I learned the business of tech. I now run a six-figure consultancy thanks to the networking opportunities here."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh6oqDA_RXRPvVFt1KuyO4GqLrPzWsVNTNYVCgB3_IvcAum5JSCzxVcn-ECq8sQF7sOFpMuRX2sguJuuhf9Jir_XpvnHngO8k4i8wYcwDr27EOLruvCGwjXcbRz2ZtJmpnkCXWpT3YMtR5AxiwV4eZVRJLawTVyirS30gG05sJKLV3Yb1bZKUDd8AGJPHjEirSeiVnmjuD3cFwDmyTh6ZN3nW3ibUa-RtRsZtEOm3oNxp7T1e_MqQh7bI7ruFUJolsiQOa3U_dsBk'
  }
];

const SuccessStories = () => {
  return (
    <section className="success-stories">
      <div className="container">
        <div className="stories-header">
          <div>
            <h2>Student Success Stories</h2>
            <p>Real transformations from our global alumni network.</p>
          </div>
          <button className="btn btn-outline">
            View All Stories
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <div className="stories-grid">
          {stories.map(story => (
            <div key={story.id} className="story-card">
              <div className="story-image">
                <img src={story.image} alt={story.name} />
              </div>
              <h3>{story.name}</h3>
              <p className="story-role">{story.role}</p>
              <p className="story-content">{story.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;