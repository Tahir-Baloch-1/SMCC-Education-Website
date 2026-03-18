import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import CoursesHero from '../components/Courses/CoursesHero';
import CourseCatalog from '../components/Courses/CourseCatalog';
import CoursesFAQ from '../components/Courses/CoursesFAQ';

const CoursesPage = () => {
  return (
    <>
      <Header />
      <main>
        <CoursesHero />
        <CourseCatalog />
        <CoursesFAQ />
      </main>
      <Footer />
    </>
  );
};

export default CoursesPage;