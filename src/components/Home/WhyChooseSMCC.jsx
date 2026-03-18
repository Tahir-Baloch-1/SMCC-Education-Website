import React from 'react';

const benefits = [
  {
    icon: 'bolt',
    title: 'Practical Skills',
    description: 'Hands-on learning through intensive workshops and live coding sessions.'
  },
  {
    icon: 'person_celebrate',
    title: 'Experienced Instructors',
    description: 'Learn from industry veterans with years of experience in leading tech firms.'
  },
  {
    icon: 'rocket_launch',
    title: 'Career Guidance',
    description: 'Personalized mentorship, resume building, and interview preparation.'
  },
  {
    icon: 'payments',
    title: 'Affordable Fees',
    description: 'High-quality education made accessible with flexible payment plans.'
  },
  {
    icon: 'architecture',
    title: 'Real Projects',
    description: 'Work on real-world projects that you can showcase in your portfolio.'
  },
  {
    icon: 'groups',
    title: 'Community Support',
    description: 'Join a vibrant network of alumni and peers to grow together.'
  }
];

const WhyChooseSMCC = () => {
  return (
    <section className="why-choose">
      <div className="container">
        <div className="why-choose-grid">
          <div className="why-choose-left">
            <h2>Why Students <span className="text-primary">Choose SMCC?</span></h2>
            <p>We don't just teach, we build careers. Our holistic approach ensures you're ready for the global market from day one.</p>
            
            <div className="student-stats">
              <div className="student-avatars">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEB8QkYLhDdiAfwZsszA9eKNgf3gDYOV4kDYat35r_2KAksBKDxooJKe2dT1_lRwoPBYP3JOtynkQh1iqhg6XOLO25wHDFEpMtbMqm9gCxKlsw9Kc-4tKOJRMfwcdzuPw-ckKmRyV1eBzBGdm-gCDY50PODOaIcSyd1FJG1m8n4etBXSiezyKnXDirI37x181iqyv2Ercm16IHTCvia_EzMibzLzSOgFcR5AQzlNeLBfz_U2zORfvCYX6O_Gk-Jn-BGNpSlhveRos" alt="Student" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk3_RdB4E6UweU2tiHWJfFDyn9x6iVBXIHuPM1Hl9j425JjN4MmlzTLDk1tg5d19J679PUtSXmdGNm1aEFn8tfpVQM__9iExihe0kMUfDtf8lZ6kZ6oJqUEzDB2-U1G8MUVoHKFYa2NafFNapnpncF0Nkjs1q7zX_pf1LFApzgeIc0k7zT_o9_0QkgHwFtRB-bh-IFJxGQDlNzPuHY8bJO2mKYpDb0ZEjCuyStf4Y1TKIu7aFmAOXWcxaQ4Ba2LPebuc9nWWqa6NE" alt="Student" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAzdyHR12JzNiaTxngYmI86EfETiix1n5w57728dVApa-REzn5LzT77fS0DfauTJmcsllGq9YfAG99ilUYw8FMBC6M5cVY_vLvYOn23eZheFK_OC2Bd9zTKvU5WxzB44cALHVzmty5u5rRu9rw_WnHMjYSq2LNifRFXkUSusmwSSQSpY2H1Eg_gdyKeu-zNVil7NgNJ9oapaX34324Vm76juHTrlFWll4gvmYHAhskigE4QinAxfZ0Hca1HdlESnwd-8VkQzK0cRI" alt="Student" />
                <div className="student-count">5k+</div>
              </div>
              <p className="student-text">Joined by over 5,000 students</p>
            </div>
          </div>
          <div className="why-choose-right">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <span className="material-symbols-outlined">{benefit.icon}</span>
                <h4>{benefit.title}</h4>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSMCC;