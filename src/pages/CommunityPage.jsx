import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import CommunityHero from '../components/Community/CommunityHero';
import SuccessStories from '../components/Community/SuccessStories';
import Events from '../components/Community/Events';
import BlogSection from '../components/Community/BlogSection';
import SocialMedia from '../components/Community/SocialMedia';

const CommunityPage = () => {
  return (
    <>
      <Header />
      <main>
        <CommunityHero />
        <SuccessStories />
        <Events />
        <BlogSection />
        <SocialMedia />
      </main>
      <Footer />
    </>
  );
};

export default CommunityPage;