import React from 'react';
import PageMeta from '../../components/PageMeta';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import CareerTimeline from './components/CareerTimeline';
import EducationSection from './components/EducationSection';
import CareerManifesto from './components/CareerManifesto';
import TestimonialCarousel from './components/TestimonialCarousel';
import CallToAction from './components/CallToAction';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="About Abraham Asrat - Senior Backend Engineer | Java & Spring Boot"
        description="Senior Backend Engineer with 4+ years of experience building and running payment and commerce systems in production with Java, Spring Boot, Apache Kafka, PostgreSQL, and AWS."
        keywords="Abraham Asrat, Senior Backend Engineer, Java, Spring Boot, Microservices, Apache Kafka, Fintech, M-PESA, Safaricom Ethiopia, Global Atlantic, A2SV"
        ogTitle="About Abraham Asrat - Senior Backend Engineer"
        ogDescription="Senior Backend Engineer specializing in Java & Spring Boot, event-driven fintech systems, and scalable microservices serving 1M+ active users."
        ogType="profile"
      />
      <Header />
      <main className="pt-24">
        <HeroSection />
        <CareerTimeline />
        <EducationSection />
        <CareerManifesto />
        <TestimonialCarousel />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default About;
