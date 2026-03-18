import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import LegalHero from '../components/Legal/LegalHero';
import PrivacyPolicy from '../components/Legal/PrivacyPolicy';
import TermsConditions from '../components/Legal/TermsConditions';
import RefundPolicy from '../components/Legal/RefundPolicy';

const LegalPage = () => {
  return (
    <>
      <Header />
      <main>
        <LegalHero />
        <PrivacyPolicy />
        <TermsConditions />
        <RefundPolicy />
      </main>
      <Footer />
    </>
  );
};

export default LegalPage;