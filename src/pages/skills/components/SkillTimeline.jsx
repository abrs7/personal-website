import React from 'react';
import Icon from '../../../components/AppIcon';

function SkillTimeline({ skills = [], onSkillClick }) {
  const skillsByYear = skills.reduce((acc, skill) => {
    const year = skill?.yearLearned || '2020';
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(skill);
    return acc;
  }, {});

  const sortedYears = Object.keys(skillsByYear).sort((a, b) => Number(b) - Number(a));

  const getProficiencyBadgeClass = (level) => {
    switch (level) {
      case 'Expert':
        return 'text-success bg-success/10 border-success/20';
      case 'Advanced':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'Intermediate':
        return 'text-warning bg-warning/10 border-warning/20';
      default:
        return 'text-muted-foreground bg-muted/20 border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-semibold text-foreground">Skill Development Timeline</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Chronological progression of core technologies and competencies mastered over time.
          </p>
        </div>
        <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
          {sortedYears.length} Milestones
        </span>
      </div>

      <div className="relative pl-8 sm:pl-10 space-y-8">
        {/* Vertical timeline rail */}
        <div className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-accent to-border"></div>

        {sortedYears.map((year) => (
          <div key={year} className="relative">
            {/* Year marker */}
            <div className="absolute -left-8 sm:-left-10 top-0.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow-brand">
              {year.slice(-2)}
            </div>

            <div className="mb-3 flex items-center space-x-3">
              <h4 className="text-lg font-bold text-foreground">{year}</h4>
              <span className="text-xs text-muted-foreground">
                {skillsByYear[year].length} {skillsByYear[year].length === 1 ? 'skill' : 'skills'} adopted
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skillsByYear[year].map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => onSkillClick?.(skill)}
                  className="text-left bg-background border border-border rounded-lg p-4 hover:border-primary/40 hover:shadow-brand transition-brand group"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-brand">
                        <Icon name={skill.icon} size={16} className="text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-foreground text-sm truncate group-hover:text-primary transition-brand">
                          {skill.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">{skill.category}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border flex-shrink-0 ${getProficiencyBadgeClass(skill.proficiency)}`}>
                      {skill.proficiency}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {skill.experience}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Last used: {skill.lastUsed}</span>
                    <Icon name="ChevronRight" size={14} className="group-hover:text-primary transition-brand" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillTimeline;
