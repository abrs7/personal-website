import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

// Only profiles that actually exist are listed here. A dead "Follow" link costs
// more credibility than an omitted platform.
const socialPlatforms = [
  {
    id: 1,
    name: 'GitHub',
    description: 'Source code, side projects and experiments',
    username: '@abrs7',
    url: 'https://github.com/abrs7',
    icon: 'Github',
    color: 'text-foreground',
    bgColor: 'bg-muted/30',
    stats: 'Backend & Full-Stack',
  },
  {
    id: 2,
    name: 'LinkedIn',
    description: 'Professional background, recommendations and updates',
    username: 'Abraham Asrat',
    url: 'https://linkedin.com/in/abraham-asrat',
    icon: 'Linkedin',
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
    stats: 'Backend Engineer — Java & Spring Boot',
  },
];

const SocialLinks = () => {
  const handleSocialClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Me Elsewhere
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Code and work history live on these two profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {socialPlatforms.map((platform) => (
            <div
              key={platform.id}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-brand transition-brand cursor-pointer flex flex-col"
              onClick={() => handleSocialClick(platform.url)}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`${platform.bgColor} ${platform.color} w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-brand`}
                >
                  <Icon name={platform.icon} size={20} />
                </div>
                <Icon
                  name="ExternalLink"
                  size={16}
                  className="text-muted-foreground group-hover:text-foreground transition-brand"
                />
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-2">{platform.name}</h3>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed flex-1">
                {platform.description}
              </p>

              <div className="space-y-1 mb-4">
                <p className={`text-sm font-medium ${platform.color}`}>{platform.username}</p>
                <p className="text-xs text-muted-foreground">{platform.stats}</p>
              </div>

              <Button
                variant="ghost"
                size="sm"
                iconName="ExternalLink"
                iconPosition="right"
                className={`w-full ${platform.color}`}
              >
                Visit Profile
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialLinks;
