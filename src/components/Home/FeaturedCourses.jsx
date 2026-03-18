import React from 'react';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    title: 'Web Application Development',
    description: 'Master modern frontend and backend technologies including React, Node.js, and Cloud Deployment.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAptziZoMDOfDVilV9nbVS6lnig43K0vMuhIottgoTRb9SNGO0QY84QR9HRZd4PiARCPLxJDWKmlWbarkBzg4dqHJkhVAaQcqe4270uAnrhmSUnAL9LTxU5EdXXppTZHiZlRGDpTpN6Nc_VVneq02m0p9mz_QgiumgYkkWiIymywQzxJqD6fwUbpriaSy-wflR3EYfwxLZt3D3t-KqBn1EYXXnFdHHOBF0EcUU2vi1WqT_WthfWkZ0TlCC7hL_cSye_n5n0uSoBz88',
    badge: 'Most Popular',
    badgeColor: 'primary'
  },
  {
    id: 2,
    title: 'Artificial Intelligence',
    description: 'Dive into Machine Learning, Neural Networks, and Large Language Models using Python.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDS41Ab-AcEcGk46CLYNbw8sjUCHyYqfCAIx43sKiPFXzqzkhtu74jX_6l_cv4ufg0J57m3LhLWHGnrmzdme5R_0OVYOLRS2WCoOXmxDo9BeAu0CcsZrU3xLyylvzDyksfA6sajzEHz-PzhOTSLWtuG_NOHqVt-HotxdMmMCs5KYoVKwHzvxQXxrnPeAsrmUinANWRSJsBk5khhKObkN1D4uVIF_NrEf-FrSvba2dPOVUxiwPT4i3mvX-lcul1qGWRPH3Bz2C8nGIM',
    badge: 'Advanced',
    badgeColor: 'purple'
  },
  {
    id: 3,
    title: 'Freelancing Mastery',
    description: 'Learn to monetize your digital skills, build a brand, and land high-paying international clients.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrR8dz69XMk-ByLVDNmO0A4HcD6sAkMJZWrHrSa2GOwpJy23z73P_E5vsojnajcIk77gr4Pn9l-LrMD2SRCpcCpUJUUL1JU147ZROGTXVyiz2opPvVVhB5k82wgYyZGRR0Pxv_qDubrkXIHy5w-QHb6L8yllAIlOfb9S-ODaRbiwxMD9nzHPJmECT1z7Q5sU0849hTdINoNr2ni2-tHdRGzOI2MOZeK3TPvNWHLbFtCMUBzo4_L3bq_YLIHNdw7WAMPga41_A8HIo',
    badge: 'Career Fast-track',
    badgeColor: 'emerald'
  }
];

const FeaturedCourses = () => {
  return (
    <section className="featured-courses">
      <div className="container">
        <div className="section-header">
          <h2>Elevate Your Career</h2>
          <p>Explore our high-demand professional courses designed to turn you into a tech specialist.</p>
        </div>
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-image">
                <img src={course.image} alt={course.title} />
                <span className={`course-badge badge-${course.badgeColor}`}>
                  {course.badge}
                </span>
              </div>
              <div className="course-content">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-footer">
                  <Link to={`/courses/${course.id}`} className="course-link">
                    Learn More
                  </Link>
                  <button className="course-arrow">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;