import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Verma',
    role: 'Frontend Developer at TechSol',
    content: '"The Web Development course at SMCC was life-changing. The hands-on projects helped me land my first job as a Junior Dev within 3 months of graduation."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0G6LUidNQ7B5kdL7EBsdZcXFv9PWSQl3j8jz1eiFAH-SCBnI3LhRGHWrzC6zPCrmvTFF2ucD18clvwP99ym2BkFlO4LV8DvG2FXnArAJQosMZ38T5UFkua44P7Zs7cJALPLWrSb1kdE45IYuRtomUVym5X5Ev3QjKuSKEo4lmb3n40gL3kZaLvcbh7muc06EXVVUJA_N8W58jVONr6i4EWERpDtUmmKwMgT2_1KVMOmAw6SwCo0-j_Nn3WCu21c7vC0NjM9q3q7g',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Data Scientist Intern',
    content: '"Artificial Intelligence seemed daunting until I joined SMCC. The instructors break down complex concepts into digestible modules. Truly top-notch."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKZxxMdOCI9mmj2vj8zwH-fHB6thfvPBeKNrrQV3T0ys2LSk7aeAKLUqr_oXHOhU17sBlcGvhrRrYIP8k2EZk0WQDUDgYYdAPlwKZXvKplQhMpn32S6iJk8USTRDrboVIuFX2l4H1oCwbMWciABfScwZx-Eg9AT1u-ndHFpJ8zBPcFZj0WRrz5D-2flXOZDfL7v4dUfcjHyllIfs-iKfLY9ElItyOzceW-fr0I64Ohg8RTZU2SJWSDSuCJ7Wl4fiVnAFtQ4-IrN4o',
    rating: 5
  },
  {
    id: 3,
    name: 'Arjun Das',
    role: 'Independent UI/UX Designer',
    content: '"Freelancing Mastery was the key to my independence. I now work with clients globally and have doubled my previous corporate income."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTCFKYECXsQ547pxdNxDuw-L-613CsYUXsFUGCtd5WoBDSJilLKcHA2MR0hEZiwWGQY9KMuZgR7IuUxBjTdilV2XzimGdy-CM6p8G0NQ1oIIE607rQuzkqiYCLLi00ElT41ayNefS76dwSbK9e8apNHkV9UJeWD2VZ_F6yYcQOmOzUzTARLQyk5Gw-69LAAL9lp1sgeSgVzPmyrdPZdXVN7pQQt7YWJd4n5S_v9Pg0ga6HsLQpButAuOlXFH9h50SAxVMbg6vJNPw',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Student Stories</h2>
          <p>Hear how SMCC transformed the careers of our graduates.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined">star</span>
                ))}
              </div>
              <p className="testimonial-content">{testimonial.content}</p>
              <div className="testimonial-author">
                <div className="author-image">
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>
                <div>
                  <h5>{testimonial.name}</h5>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;