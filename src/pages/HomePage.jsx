import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Hero from '../components/Home/Hero';
import TrustBar from '../components/Home/TrustBar';
import FeaturedCourses from '../components/Home/FeaturedCourses';
import WhyChooseSMCC from '../components/Home/WhyChooseSMCC';
import Testimonials from '../components/Home/Testimonials';
import FinalCTA from '../components/Home/FinalCTA';

const HomePage = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <FeaturedCourses />
        <WhyChooseSMCC />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;