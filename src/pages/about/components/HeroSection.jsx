import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import { downloadResume } from '../../../utils/api';
import { useSiteProfile } from '../../../context/PortfolioDataContext';

const HeroSection = () => {
  const navigate = useNavigate();
  const profile = useSiteProfile();
  // Photo set from /admin; falls back to a monogram when none is configured.
  const photoUrl = profile?.profileImage || '';
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = Boolean(photoUrl) && !photoFailed;

  return (
    <section className="relative bg-background-canvas py-16 lg:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%227%22%20cy%3D%227%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] bg-repeat"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6">
              <div className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></div>
              Senior Backend Engineer • Java &amp; Spring Boot • Fintech &amp; Payments
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Building Systems That
              <span className="block text-transparent bg-gradient-to-r from-primary via-accent to-trust-builder bg-clip-text">
                Scale &amp; Perform
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              Senior Backend Engineer with 4+ years of experience building and running payment and commerce systems in production, with Java and Spring Boot as my primary stack. At Safaricom Ethiopia, I own backend services behind the M-PESA super app serving 1M+ active users across back-office, notifications, mini-apps, and analytics pipelines. Known for turning slow APIs, flaky batch jobs, and hard-to-trace failures into measurable reliability and performance wins.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                variant="default"
                size="lg"
                iconName="Download"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white glow-cta"
                onClick={downloadResume}
              >
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Mail"
                iconPosition="left"
                className="border-primary text-primary hover:bg-primary/10"
                onClick={() => navigate('/contact')}
              >
                Get In Touch
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-primary">1M+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-accent">50M+</div>
                <div className="text-sm text-muted-foreground">ETB Daily</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-trust-builder">80%</div>
                <div className="text-sm text-muted-foreground">Less Manual Work</div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-1">
                <div className="w-full h-full rounded-2xl overflow-hidden bg-card">
                  {/* Photo is managed from /admin -> Profile. With none set this
                      renders a monogram rather than a stand-in face. */}
                  {showPhoto ? (
                    <img
                      src={photoUrl}
                      alt={profile?.profileImageAlt || 'Abraham Asrat, Senior Backend Engineer'}
                      className="w-full h-full object-cover"
                      onError={() => setPhotoFailed(true)}
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20"
                      aria-label="Abraham Asrat"
                      role="img"
                    >
                      <span className="text-7xl font-bold text-primary/70 select-none">AA</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-card border border-border rounded-lg p-3 shadow-brand animate-bounce">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-trust-builder rounded-full"></div>
                  <span className="text-sm font-medium text-foreground">Open to Remote</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg p-3 shadow-brand">
                <div className="flex items-center space-x-2">
                  <div className="text-sm font-bold text-primary">4+</div>
                  <span className="text-sm text-muted-foreground">Years Exp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
