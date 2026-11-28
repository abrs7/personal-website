import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

// Every figure here maps to a specific, verifiable line in the CV.
const FINAL_VALUES = {
  users: 1000000,     // M-PESA super app active users (Safaricom Ethiopia)
  manualWork: 80,     // Manual intervention cut by Control-M automation (GAFG)
  dailyEtb: 50,       // 50M+ ETB processed daily through M-PESA services
  uptime: 99.9        // Uptime sustained on critical financial batch processes
};

const QuickStatsSection = () => {
  const [counters, setCounters] = useState({
    users: 0,
    manualWork: 0,
    dailyEtb: 0,
    uptime: 0
  });

  useEffect(() => {
    const duration = 1600;
    const steps = 40;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(currentStep / steps, 1);

      setCounters({
        users: Math.round(FINAL_VALUES.users * progress),
        manualWork: Math.round(FINAL_VALUES.manualWork * progress),
        dailyEtb: Math.round(FINAL_VALUES.dailyEtb * progress),
        uptime: Number((FINAL_VALUES.uptime * progress).toFixed(1))
      });

      if (currentStep >= steps) {
        window.clearInterval(timer);
      }
    }, stepDuration);

    return () => window.clearInterval(timer);
  }, []);

  const stats = [
    {
      icon: 'Users',
      value: counters.users,
      suffix: '+',
      label: 'Active Users',
      description: 'On the M-PESA super app services I own at Safaricom Ethiopia',
      color: 'text-conversion-accent',
      bgColor: 'bg-conversion-accent/10',
      format: 'compact'
    },
    {
      icon: 'TrendingUp',
      value: counters.dailyEtb,
      suffix: 'M+ ETB',
      label: 'Processed Daily',
      description: 'Daily transaction volume flowing through those services',
      color: 'text-cta',
      bgColor: 'bg-cta/10'
    },
    {
      icon: 'Workflow',
      value: counters.manualWork,
      suffix: '%',
      label: 'Less Manual Work',
      description: 'Manual intervention removed by Control-M batch automation',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      icon: 'ShieldCheck',
      value: counters.uptime,
      suffix: '%',
      label: 'Batch Uptime',
      description: 'Sustained on critical financial batch processes',
      color: 'text-trust-builder',
      bgColor: 'bg-trust-builder/10'
    }
  ];

  const formatValue = (value, format) => {
    if (format === 'compact') {
      if (value >= 1_000_000) {
        return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
      }
      if (value >= 1_000) {
        return `${Math.round(value / 1_000)}K`;
      }
    }
    return value.toString();
  };

  return (
    <section id="quick-stats" className="py-16 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Impact by the Numbers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quantified achievements that demonstrate the real-world impact of
            engineering solutions across fintech and enterprise systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="relative group">
              <div className="bg-background border border-border rounded-xl p-6 text-center transition-brand hover:shadow-brand-strong hover:border-primary/20 h-full">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${stat.bgColor} mb-4`}>
                  <Icon name={stat.icon} size={24} className={stat.color} />
                </div>

                {/* Value */}
                <div className="mb-2">
                  <span className={`text-3xl font-bold ${stat.color}`}>
                    {formatValue(stat.value, stat.format)}
                  </span>
                  <span className={`text-2xl font-bold ${stat.color}`}>
                    {stat.suffix}
                  </span>
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  {stat.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-brand rounded-xl pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Context */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-muted rounded-full">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">
              4+ years delivering production fintech &amp; commerce systems
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickStatsSection;
