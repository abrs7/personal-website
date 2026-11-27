import React from 'react';
import PageMeta from '../../components/PageMeta';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import QuickStatsSection from './components/QuickStatsSection';
import TechStackSection from './components/TechStackSection';
import FeaturedProjectsSection from './components/FeaturedProjectsSection';
import CallToActionSection from './components/CallToActionSection';

const Homepage = () => {
  return (
    <>
      <PageMeta
        title="Abraham Asrat - Senior Backend Engineer | Java & Spring Boot"
        description="Senior Backend Engineer specializing in Java, Spring Boot, microservices, Apache Kafka, and cloud automation. Serving 1M+ users with 25+ projects delivered and 20% process optimization."
        keywords="senior backend engineer, java, spring boot, microservices, apache kafka, fintech, python, django, postgresql, aws, workflow automation"
        ogTitle="Abraham Asrat - Senior Backend Engineer | Java & Spring Boot"
        ogDescription="Engineering solutions that scale. Backend systems that drive business growth. From concept to production-ready systems."
      />
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24">
          <HeroSection />
          <QuickStatsSection />
          <TechStackSection />
          <FeaturedProjectsSection />
          <CallToActionSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;
