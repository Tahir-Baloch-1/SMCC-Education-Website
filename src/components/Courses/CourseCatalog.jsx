import React, { useState } from 'react';
import CourseCard from './CourseCard';

const courses = [
  {
    id: 1,
    title: 'Web Application Development',
    subtitle: 'Full-Stack Specialization',
    description: 'Comprehensive curriculum designed to transform beginners into job-ready full-stack engineers. Master front-end interactivity and back-end scalability.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVvoianC190GH1fNcQu6efDpSSzH-nkv-4af9_W5KXC-s-SpO3ydALfesNq4TXMdpuS-bqrPxWv7CxqYPworYu5RNy735SNmNFKs-2EoMT3ryIM2l0yDdT691BxMUmvRzG8Bzri_QGyRf3mct6Rbv1C4wI09EVlzz6GjGImP26anw7kWvMAFfevKzQU4yBhENJiakvS3cZ4Aeh6uS4p4Q1s5yXo0WwXIhEYwLQoQb3S6hYnP58ps4rlQ9DTWw_hTXSCx3OdyEtfoc',
    badge: 'Most Popular',
    badgeColor: 'primary',
    rating: 4.9,
    features: [
      'React & Modern UI/UX',
      'Node.js & Express APIs',
      'SQL & NoSQL Databases',
      'CI/CD & Deployment'
    ],
    duration: '16 Weeks',
    certification: 'Professional Cert',
    fee: 'Contact for details'
  },
  {
    id: 2,
    title: 'Artificial Intelligence',
    subtitle: 'Intelligence Systems',
    description: 'Dive into the world of smart systems. Learn how to build, train, and deploy machine learning models using industry-standard tools and frameworks.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDULL3iLSoN6ZfioLTd2dY6OkkhjKg4PRG2D5Qa_A_fE4B6Q4uvIIgyZ-0_s8-fFLbc3OGfRs_ay1Bqc5LUDlzQ8z2RzyQIoonbXmHpLcadhqTyupFICA41De9yMREcUX9y7ZE04MBOZPELf5rztfcIdRe9uFd66ksixeIJU0e0q5l_oZvrFKcdVDFALS8NcWZMs3hUujUAcT797VNfLssFl-sfrum_iidQA4fsR0jZ694J82vsDytBSoYeQayAyzoRu9zmJbtR6AM',
    badge: 'Advanced Tech',
    badgeColor: 'purple',
    rating: 4.8,
    features: [
      'Python for Data Science',
      'ML Algorithms & Scikit-Learn',
      'Neural Networks & TensorFlow',
      'Natural Language Processing'
    ],
    duration: '14 Weeks',
    certification: 'AI Specialist Cert',
    fee: 'Contact for details'
  },
  {
    id: 3,
    title: 'Freelancing Mastery',
    subtitle: 'Business & Independence',
    description: 'Learn the secrets of the global gig economy. Build a bulletproof portfolio and master the art of client acquisition on platforms like Upwork and Fiverr.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6qxIinBhvjgNRL2JdUsRdvFdOq4CGKQSG6CkvmytEi8kEYwK8Zi80vx8OdSy3DzivarFQY5xN5qpdF2iHA8y_v-bXYRMc0xzt1F28WEbDqf_qVfQSwpiZz0ZKxJkZMiEUwqqtk6V0bkbzyRS-KbokipoPi_jD44RRm7qvg-KZTLqT5tUpqLQS2Qb9Wm6AXADYlAdCZKOtK4BiFELhA1R6op08UKJM_LzbbMLYbrBQZmE-utGOkqaXXjzGI2FX2rhPHBt5EGmiKyY',
    badge: 'Career Oriented',
    badgeColor: 'emerald',
    rating: 5.0,
    features: [
      'Upwork & Fiverr Optimization',
      'Proposal Writing & Sales',
      'Portfolio Building',
      'Global Payment Solutions'
    ],
    duration: '12 Weeks',
    certification: 'Business Cert',
    fee: 'Contact for details'
  }
];

const CourseCatalog = () => {
  const [enrollingId, setEnrollingId] = useState(null);

  const handleEnroll = (courseId) => {
    setEnrollingId(courseId);
    // Simulate API call
    setTimeout(() => {
      setEnrollingId(null);
      alert('Enrollment request sent! Our team will contact you soon.');
    }, 1500);
  };

  return (
    <section className="course-catalog">
      <div className="container">
        <div className="section-header">
          <h2>Course Catalog</h2>
          <div className="section-divider"></div>
        </div>
        <div className="catalog-list">
          {courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onEnroll={handleEnroll}
              isEnrolling={enrollingId === course.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCatalog;