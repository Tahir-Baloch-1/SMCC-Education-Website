import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import AboutHero from '../components/About/AboutHero';
import LegacySection from '../components/About/LegacySection';
import VisionMission from '../components/About/VisionMission';
import FounderSection from '../components/About/FounderSection';
import Timeline from '../components/About/Timeline';

const AboutPage = () => {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <LegacySection />
        <VisionMission />
        <FounderSection />
        <Timeline />
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;