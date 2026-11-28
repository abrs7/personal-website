import React from 'react';
import Icon from '../../../components/AppIcon';

const ExperienceStats = () => {
  const stats = [
    {
      id: 1,
      icon: "Users",
      value: "1M+",
      label: "Users Served",
      description: "Active users across M-PESA & commerce platforms",
      color: "text-primary"
    },
    {
      id: 2,
      icon: "Banknote",
      value: "50M+ ETB",
      label: "Processed Daily",
      description: "Daily transaction volume through M-PESA services",
      color: "text-success"
    },
    {
      id: 3,
      icon: "TrendingUp",
      value: "80%",
      label: "Less Manual Work",
      description: "Manual intervention removed via Control-M automation",
      color: "text-warning"
    },
    {
      id: 4,
      icon: "Calendar",
      value: "4+ Years",
      label: "Experience",
      description: "Professional software & backend engineering",
      color: "text-accent"
    },
    {
      id: 5,
      icon: "Building",
      value: "7",
      label: "Organizations",
      description: "Fintech, enterprise, e-commerce & ML teams",
      color: "text-conversion-accent"
    },
    {
      id: 6,
      icon: "Award",
      value: "99.9%",
      label: "Batch Uptime",
      description: "Sustained on critical financial batch processes",
      color: "text-trust-builder"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card border border-border rounded-xl p-6 hover:shadow-brand transition-brand group"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-muted/50 group-hover:bg-muted transition-brand">
              <Icon
                name={stat?.icon}
                size={24}
                className={stat?.color}
              />
            </div>
            <div className="flex-1">
              <div className="text-2xl font-bold text-foreground">{stat?.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{stat?.label}</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-3">{stat?.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ExperienceStats;
