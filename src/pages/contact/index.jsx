import React from 'react';
import PageMeta from '../../components/PageMeta';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import ContactHero from './components/ContactHero';
import ContactMethods from './components/ContactMethods';
import ContactForm from './components/ContactForm';
import SchedulingSection from './components/SchedulingSection';
import SocialLinks from './components/SocialLinks';

const ContactPage = () => {
  return (
    <>
      <PageMeta
        title="Contact - Abraham Asrat | Backend Engineer"
        description="Get in touch with Abraham Asrat for backend development, API integration, and technical consulting. Available for new opportunities and collaborations."
        keywords="contact, backend engineer, hire developer, technical consulting, project collaboration"
        ogTitle="Contact Abraham Asrat - Backend Engineer"
        ogDescription="Ready to discuss your next project? Contact Abraham for backend development and technical consulting services."
      />
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24">
          <ContactHero />
          <ContactMethods />
          <ContactForm />
          <SchedulingSection />
          <SocialLinks />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
