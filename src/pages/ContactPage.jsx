import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import ContactHero from '../components/Contact/ContactHero';
import ContactInfo from '../components/Contact/ContactInfo';
import ContactForm from '../components/Contact/ContactForm';
import LocationMap from '../components/Contact/LocationMap';

const ContactPage = () => {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <ContactInfo />
        <ContactForm />
        <LocationMap />
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;