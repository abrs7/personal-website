import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { usePortfolioData } from '../../../context/PortfolioDataContext';

const CareerTimeline = () => {
  const { portfolio } = usePortfolioData();
  const timelineData = portfolio?.work_experiences || [];
  const [expandedItem, setExpandedItem] = useState(timelineData[0]?.id ?? null);

  useEffect(() => {
    if (timelineData.length > 0 && !timelineData.some((item) => item.id === expandedItem)) {
      setExpandedItem(timelineData[0].id);
    }
  }, [timelineData, expandedItem]);

  const toggleExpanded = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Professional Journey
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            From applied machine learning and full-stack delivery to owning high-scale Java/Spring Boot payment platforms and enterprise cloud automation.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden sm:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-trust-builder"></div>

          <div className="space-y-8">
            {timelineData.map((item) => (
              <div key={item.id} className="relative flex items-start sm:space-x-8">
                {/* Timeline Icon */}
                <div className={`hidden sm:flex relative z-10 items-center justify-center w-16 h-16 ${item.badgeBgClass || 'bg-primary'} rounded-full shadow-brand flex-shrink-0`}>
                  <Icon name={item.icon || 'Briefcase'} size={24} className="text-white" />
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-card border border-border rounded-xl p-6 shadow-brand hover:shadow-brand-strong transition-brand">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {item.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                        <span className="inline-flex items-center space-x-1.5 font-medium text-foreground">
                          <Icon name="Building" size={14} className="text-primary" />
                          <span>{item.company}</span>
                        </span>
                        {item.location && (
                          <>
                            <span>•</span>
                            <span>{item.location}</span>
                          </>
                        )}
                        {item.type && (
                          <>
                            <span>•</span>
                            <span className="text-primary font-medium">{item.type}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 flex-shrink-0">
                      <span className="text-xs sm:text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">
                        {item.period}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleExpanded(item.id)}
                        aria-label={expandedItem === item.id ? "Collapse achievements" : "Expand achievements"}
                        className="p-2 hover:bg-muted/50 rounded-lg transition-brand"
                      >
                        <Icon
                          name={expandedItem === item.id ? "ChevronUp" : "ChevronDown"}
                          size={20}
                          className="text-muted-foreground"
                        />
                      </button>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Technologies */}
                  {(item.technologies || []).length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="text-xs font-medium bg-muted/40 text-foreground px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Expanded Content */}
                  {expandedItem === item.id && (item.achievements || []).length > 0 && (
                    <div className="border-t border-border pt-4 animate-slide-up">
                      <h4 className="font-semibold text-foreground mb-3 flex items-center">
                        <Icon name="Trophy" size={16} className="mr-2 text-warning" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {item.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start space-x-2.5">
                            <Icon name="CheckCircle" size={16} className="text-trust-builder mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerTimeline;
