import React, { useState, useMemo, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { usePortfolioData } from '../../../context/PortfolioDataContext';

const ExperienceTimeline = ({ filters = { technology: 'all', industry: 'all', impact: 'all' }, onResetFilters }) => {
  const { portfolio } = usePortfolioData();
  const experiences = portfolio?.work_experiences || [];
  const [expandedRole, setExpandedRole] = useState(experiences[0]?.id ?? null);

  useEffect(() => {
    if (experiences.length > 0 && !experiences.some((exp) => exp.id === expandedRole)) {
      setExpandedRole(experiences[0].id);
    }
  }, [experiences, expandedRole]);

  const filteredExperiences = useMemo(() => {
    return experiences.filter((exp) => {
      const techMatch = !filters.technology || filters.technology === 'all' || (exp.techGroups || []).includes(filters.technology);
      const industryMatch = !filters.industry || filters.industry === 'all' || (exp.industries || []).includes(filters.industry);
      const impactMatch = !filters.impact || filters.impact === 'all' || (exp.impactLevels || []).includes(filters.impact);
      return techMatch && industryMatch && impactMatch;
    });
  }, [experiences, filters]);

  const toggleExpanded = (roleId) => {
    setExpandedRole(expandedRole === roleId ? null : roleId);
  };

  if (filteredExperiences.length === 0) {
    return (
      <div className="text-center py-12">
        <Icon name="Search" size={40} className="text-muted-foreground mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No matching experience entries
        </h3>
        <p className="text-sm text-muted-foreground mb-5">
          Try broadening your technology, industry, or impact filters.
        </p>
        {onResetFilters && (
          <Button variant="outline" size="sm" iconName="RotateCcw" iconPosition="left" onClick={onResetFilters}>
            Reset Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-5 sm:left-8 top-0 bottom-0 w-0.5 bg-border"></div>
      <div className="space-y-8">
        {filteredExperiences.map((exp) => (
          <div key={exp.id} className="relative">
            {/* Timeline Dot */}
            <div className="absolute left-3.5 sm:left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>

            {/* Experience Card */}
            <div className="ml-12 sm:ml-16 bg-background border border-border rounded-xl p-6 hover:shadow-brand transition-brand">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center">
                    {exp.companyLogo ? (
                      <Image
                        src={exp.companyLogo}
                        alt={exp.companyLogoAlt || `${exp.company} logo`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      // No real logo on file — show initials rather than a stock
                      // photo that only looks like a company mark.
                      <span
                        aria-hidden="true"
                        className="text-base font-semibold text-muted-foreground"
                      >
                        {exp.company
                          ?.split(/\s+/)
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((word) => word[0]?.toUpperCase())
                          .join('')}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center space-x-1">
                        <Icon name="Calendar" size={14} />
                        <span>{exp.period || exp.duration}</span>
                      </span>
                      {exp.location && (
                        <span className="flex items-center space-x-1">
                          <Icon name="MapPin" size={14} />
                          <span>{exp.location}</span>
                        </span>
                      )}
                      {exp.type && (
                        <span className="flex items-center space-x-1">
                          <Icon name="Briefcase" size={14} />
                          <span>{exp.type}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleExpanded(exp.id)}
                  className="p-2 rounded-lg hover:bg-muted transition-brand flex-shrink-0"
                  aria-label={expandedRole === exp.id ? "Collapse details" : "Expand details"}
                >
                  <Icon
                    name={expandedRole === exp.id ? "ChevronUp" : "ChevronDown"}
                    size={20}
                  />
                </button>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-4">{exp.description}</p>

              {/* Technology Tags */}
              {(exp.technologies || []).length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Expanded Content */}
              {expandedRole === exp.id && (
                <div className="border-t border-border pt-4 space-y-6 animate-slide-up">
                  {(exp.achievements || []).length > 0 && (
                    <div>
                      <h4 className="text-base font-semibold text-foreground mb-3 flex items-center space-x-2">
                        <Icon name="Trophy" size={18} className="text-warning" />
                        <span>Key Achievements</span>
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start space-x-3">
                            <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(exp.projects || []).length > 0 && (
                    <div>
                      <h4 className="text-base font-semibold text-foreground mb-3 flex items-center space-x-2">
                        <Icon name="Code" size={18} className="text-primary" />
                        <span>Major Projects</span>
                      </h4>
                      <div className="grid gap-4 md:grid-cols-2">
                        {exp.projects.map((project, projIndex) => (
                          <div key={projIndex} className="bg-muted/40 rounded-lg p-4">
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <h5 className="font-medium text-foreground">{project.name}</h5>
                              {project.impact && (
                                <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full whitespace-nowrap">
                                  {project.impact}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;
