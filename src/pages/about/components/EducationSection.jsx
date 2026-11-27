import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { usePortfolioData } from '../../../context/PortfolioDataContext';

const EducationSection = () => {
  const { portfolio } = usePortfolioData();
  const educationData = portfolio?.education || [];
  const certificationsAndCommunity = portfolio?.certificates || [];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Education, Certifications &amp; Community
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Grounded in computer engineering, continuous technical learning, and giving back through algorithmic mentorship with A2SV.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center">
              <Icon name="GraduationCap" size={24} className="mr-3 text-primary" />
              Education
            </h3>

            <div className="space-y-6">
              {educationData.map((edu) => (
                <div key={edu.id} className="bg-background border border-border rounded-xl p-6 shadow-brand">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted/30 flex-shrink-0">
                      <Image
                        src={edu.logo || 'https://res.cloudinary.com/dril6qcv0/image/upload/v1762088650/DMU_qewu5n.png'}
                        alt={edu.logoAlt || `${edu.institution} emblem`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-foreground mb-1">
                        {edu.degree}
                      </h4>
                      <div className="flex items-center space-x-2 text-muted-foreground mb-2">
                        <Icon name="MapPin" size={16} />
                        <span>
                          {edu.institution}
                          {edu.location ? `, ${edu.location}` : ''}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-primary font-medium">{edu.period}</span>
                      </div>
                    </div>
                  </div>

                  {edu.description && (
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {edu.description}
                    </p>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    {(edu.coursework || []).length > 0 && (
                      <div>
                        <h5 className="font-semibold text-foreground mb-3 flex items-center">
                          <Icon name="BookOpen" size={16} className="mr-2 text-accent" />
                          Core Coursework
                        </h5>
                        <ul className="space-y-1.5">
                          {edu.coursework.map((course, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-center">
                              <Icon name="Dot" size={16} className="mr-1 text-primary flex-shrink-0" />
                              <span>{course}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(edu.highlights || []).length > 0 && (
                      <div>
                        <h5 className="font-semibold text-foreground mb-3 flex items-center">
                          <Icon name="Award" size={16} className="mr-2 text-warning" />
                          Highlights
                        </h5>
                        <ul className="space-y-2">
                          {edu.highlights.map((item, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-start">
                              <Icon name="Star" size={12} className="mr-2 mt-1 text-warning flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Languages card from CV */}
            <div className="mt-6 bg-background border border-border rounded-xl p-6 shadow-brand">
              <h4 className="text-lg font-bold text-foreground mb-4 flex items-center">
                <Icon name="Languages" size={20} className="mr-2.5 text-trust-builder" />
                Languages
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/20 rounded-lg border border-border">
                  <div className="font-semibold text-foreground">English</div>
                  <div className="text-xs text-muted-foreground">Professional Working Proficiency</div>
                </div>
                <div className="p-3 bg-muted/20 rounded-lg border border-border">
                  <div className="font-semibold text-foreground">Amharic</div>
                  <div className="text-xs text-muted-foreground">Native / Bilingual Proficiency</div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications & Community */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center">
              <Icon name="Award" size={24} className="mr-3 text-accent" />
              Certifications &amp; Community
            </h3>

            <div className="space-y-5">
              {certificationsAndCommunity.map((item) => (
                <div key={item.id} className="bg-background border border-border rounded-xl p-6 shadow-brand hover:shadow-brand-strong transition-brand">
                  <div className="flex items-start space-x-4 mb-3">
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon name={item.icon || 'Award'} size={22} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="text-lg font-bold text-foreground">
                          {item.name}
                        </h4>
                        {item.type && (
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-accent/10 text-accent">
                            {item.type}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-primary font-medium mb-2">
                        {item.issuer}
                      </div>
                      {item.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {(item.skills || []).length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
