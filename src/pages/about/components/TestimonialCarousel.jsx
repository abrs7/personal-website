import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { usePortfolioData } from '../../../context/PortfolioDataContext';

const TestimonialCarousel = () => {
  const { portfolio } = usePortfolioData();
  const testimonials = portfolio?.recommendations || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (currentIndex >= testimonials.length && testimonials.length > 0) {
      setCurrentIndex(0);
    }
  }, [testimonials.length, currentIndex]);

  const nextTestimonial = () => {
    if (testimonials.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    if (testimonials.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 8000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const active = testimonials[currentIndex] || testimonials[0];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-4">
            <Icon name="Linkedin" size={14} />
            <span>Verified LinkedIn Recommendations</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            What Managers &amp; Colleagues Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Direct recommendations from engineering leaders and product managers who managed my work firsthand.
          </p>
        </div>

        {active && (
          <div
            className="relative bg-background border border-border rounded-2xl p-6 sm:p-10 lg:p-12 shadow-brand"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            {testimonials.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevTestimonial}
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted/50 transition-brand shadow-brand z-10"
                  aria-label="Previous recommendation"
                >
                  <Icon name="ChevronLeft" size={20} className="text-muted-foreground" />
                </button>

                <button
                  type="button"
                  onClick={nextTestimonial}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted/50 transition-brand shadow-brand z-10"
                  aria-label="Next recommendation"
                >
                  <Icon name="ChevronRight" size={20} className="text-muted-foreground" />
                </button>
              </>
            )}

            {/* Testimonial Content */}
            <div className="px-8 sm:px-12">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-5">
                  <Icon name="Quote" size={24} className="text-primary" />
                </div>

                <blockquote className="space-y-4 text-left sm:text-center text-base sm:text-lg text-foreground/95 leading-relaxed mb-8">
                  {(active.paragraphs || []).map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-border">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-brand">
                  {active.initials || active.name?.slice(0, 2).toUpperCase()}
                </div>
                <div className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <span className="font-bold text-foreground text-lg">{active.name}</span>
                    <Icon name="BadgeCheck" size={16} className="text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">{active.role}</div>
                  {(active.relationship || active.date) && (
                    <div className="text-primary text-xs font-medium mt-0.5">
                      {[active.relationship, active.date].filter(Boolean).join(' • ')}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Dots Indicator */}
            {testimonials.length > 1 && (
              <div className="flex justify-center space-x-2 mt-8">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToTestimonial(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-7 bg-primary'
                        : 'w-2.5 bg-muted/60 hover:bg-muted'
                    }`}
                    aria-label={`View recommendation from ${item.name}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-12 text-center">
          <div>
            <div className="text-2xl font-bold text-primary mb-1">25+</div>
            <div className="text-sm text-muted-foreground">Projects Delivered</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent mb-1">20%</div>
            <div className="text-sm text-muted-foreground">Process Optimization</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-trust-builder mb-1">4+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
