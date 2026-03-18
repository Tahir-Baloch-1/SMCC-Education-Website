import React from 'react';

const events = [
  {
    id: 1,
    title: 'The Future of Generative AI in Web Design',
    date: 'Oct 24, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVLv1GxSKcq2ZykNpt-Zb4ynJbyhpIswVLpmbYx8aRKVaAyTXSROGqCb4ig-MitqW1yXc_m4t6XD4u1biuL5DLtNWBPP7xzLSMT6Y-l3xcvNtsLlLANeZThMiF-UguOTe4b6rEcDdgs6w4icUsQtHPT_gAYpSgUTP2fq_KbVxwxmfbNEWtRtjeZgQ6GqesVZnxQSQ1CVLUr5Da91Wj-hVBg8uLYxCVQrQVFoA9WnDaSRFMSpQUqMwji-N01xcYVEZ3R6lMaGSnCe0',
    badge: 'Live Next Week'
  },
  {
    id: 2,
    title: 'UI/UX Masterclass: Advanced Figma Prototyping',
    date: 'Oct 28, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB17ms6UdU4qEXOKIXUVAZugqqf9ahSu8CIA8Zqm9RW34mqayCAbM-pwPMXmj3985yLiaLi2ChYxwTRozcthh6SBbdFZIqHjFPt9bsulLtqm9tAhmnM_QsMYaNrRT832MAHlEAJ5ELT5KehMuAl-bPqxWIlWryCmHXSNTuhy4ZIC5CkGxdL6J26PIp8geXgZFecLMWbfhXwDX0LjvfkcpDYlZw2mFX78PgEvPHg22zBLWXDuWDjr4EP4YOdekefxOXQh4egGMWJv_E',
    badge: ''
  },
  {
    id: 3,
    title: 'Career Strategy: From Junior to Lead',
    date: 'Nov 02, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA65qQpM7yZS-7JHr7nJRLvHnDyyDDHWykqSpXEjsPN0K_ItvgiJc1TUbG8gcYbUpPfxrGJSR2Wy9gWTsdOALiENDK9oga0hk-uykISenDlTWyK-Jv_RY-GNEkPWjLAMeFl0if41cupsDTdoa86Q_RXhPJL4BN9vdP7uF-TOoCPnEkkRarnrtrvUYFnTd6LAd5JOuyU-MfEFBTOk7DAE3U-hBGSrJKYGjVe1oXL62F9U1RDcC0qiITjUEg228ZQ3CjqLntxBbO6OCo',
    badge: ''
  },
  {
    id: 4,
    title: 'Global Student Networking Mixer',
    date: 'Nov 15, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0WobCCrZ7ak73NBTDa3_C34LocvpLwRuN2DdnTnyj_TxofzlzJkYxmKlPPUo1-x9f-YQOfv090lDQPOAO6SuY6e9KWXdKo8-PffzWkA1ujwdtJPLe-PXk6SEGIvQ8m2moGnqOdC1O_X6Hty_ynnBtRAvCX0HBiOIFn1uAIUSPysc3VbaUGOSjbHPaI2AczWKEfWUKhEtOlgOtn9wMrzATkte_SE8Ip53PNMmiQT7oDY7nMu6G02zxVv_ZTXn-pyW_45dnWOvsKpM',
    badge: ''
  }
];

const Events = () => {
  return (
    <section className="events-section">
      <div className="container">
        <div className="section-header">
          <h2>Events & Workshops</h2>
          <p>Upskill through our immersive weekly sessions.</p>
        </div>
        <div className="events-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <img src={event.image} alt={event.title} />
              <div className="event-overlay"></div>
              {event.badge && (
                <span className="event-badge">{event.badge}</span>
              )}
              <div className="event-info">
                <span className="event-date">{event.date}</span>
                <h4>{event.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;