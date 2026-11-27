import React from 'react';
import Icon from '../../../components/AppIcon';

const CareerProgression = () => {
  const careerMilestones = [
    {
      id: 1,
      year: "2021",
      title: "ML Intern & Web Developer",
      company: "iCog Labs & BirLuz ICT Solutions",
      description: "Started engineering journey building deep-learning classifiers and shipping client web applications including telemedicine portals.",
      skills: ["Python", "TensorFlow", "JavaScript", "Web Development"],
      achievement: "92% CNN validation accuracy & 10+ client websites delivered",
      growth: "Engineering foundations"
    },
    {
      id: 2,
      year: "2023",
      title: "Backend & Fintech Software Engineer",
      company: "BlackRock Consultancy · ArifPay · Purpose Black Ethiopia",
      description: "Scaled multi-vendor e-commerce and fintech backends, improving API speed by 35% and checkout success by 25%.",
      skills: ["Python/Django", "Node.js", "PostgreSQL", "Redis", "AWS CI/CD"],
      achievement: "Scaled Kegeberew to 75K+ users & ArifPay APIs to 15K+ req/day",
      growth: "Production scale & reliability"
    },
    {
      id: 3,
      year: "2024",
      title: "Control-M Automation Engineer (Remote US)",
      company: "Global Atlantic Financial Group",
      description: "Automated enterprise batch operations and AWS Batch integrations for US financial services.",
      skills: ["Control-M", "AWS Batch", "Automation", "Monitoring"],
      achievement: "Automated 65+ critical batch jobs at 99.9% uptime",
      growth: "Enterprise automation & remote leadership"
    },
    {
      id: 4,
      year: "2025",
      title: "Specialist – M-PESA Digital Channel Developer",
      company: "Safaricom Ethiopia",
      description: "Building high-scale Java & Spring Boot microservices, Kafka analytics pipelines, and cross-app telemetry for 1M+ active users.",
      skills: ["Java", "Spring Boot", "Apache Kafka", "GraphQL", "Kubernetes"],
      achievement: "Powering M-PESA super app digital channels for 1M+ users",
      growth: "Distributed systems & fintech architecture"
    }
  ];

  const skillEvolution = {
    "2021–2022": ["Python", "TensorFlow / CNN", "JavaScript", "Full-Stack Web"],
    "2023": ["Django / DRF", "Node.js / MongoDB", "PostgreSQL & Redis", "Docker & AWS"],
    "2024": ["BMC Control-M", "AWS Batch", "GitHub Actions CI/CD", "Remote US Delivery"],
    "2025–Present": ["Java & Spring Boot", "Apache Kafka", "GraphQL & Keycloak", "Cross-App Telemetry"]
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="TrendingUp" size={24} className="text-primary" />
        <h3 className="text-xl font-semibold text-foreground">Career Progression</h3>
      </div>
      <div className="space-y-8">
        {careerMilestones?.map((milestone, index) => (
          <div key={milestone?.id} className="relative">
            {/* Progress Line */}
            {index < careerMilestones?.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
            )}

            <div className="flex items-start space-x-4">
              {/* Year Badge */}
              <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${
                milestone?.year === "2025"
                  ? 'bg-primary text-primary-foreground ring-4 ring-primary/20'
                  : 'bg-primary/90 text-primary-foreground'
              }`}>
                {milestone?.year?.slice(-2)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="text-lg font-semibold text-foreground">{milestone?.title}</h4>
                  {milestone?.year === "2025" && (
                    <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                      Current
                    </span>
                  )}
                </div>

                <p className="text-primary font-medium mb-2">{milestone?.company}</p>
                <p className="text-muted-foreground text-sm mb-4">{milestone?.description}</p>

                {/* Achievement & Growth */}
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-start space-x-2">
                    <Icon name="Award" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Key Achievement</div>
                      <div className="text-sm text-muted-foreground">{milestone?.achievement}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Icon name="Target" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Growth Focus</div>
                      <div className="text-sm text-muted-foreground">{milestone?.growth}</div>
                    </div>
                  </div>
                </div>

                {/* Skills Developed */}
                <div className="flex flex-wrap gap-2">
                  {milestone?.skills?.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-muted/50 text-muted-foreground text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills Evolution Chart */}
      <div className="mt-8 pt-6 border-t border-border">
        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Code" size={18} />
          <span>Skills Evolution Timeline</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(skillEvolution)?.map(([year, skills]) => (
            <div key={year} className="bg-muted/30 rounded-lg p-4">
              <div className="text-sm font-semibold text-foreground mb-2">{year}</div>
              <div className="space-y-1">
                {skills?.map((skill, index) => (
                  <div key={index} className="text-xs text-muted-foreground">
                    • {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Metrics */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">4+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">25+</div>
            <div className="text-sm text-muted-foreground">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">20%</div>
            <div className="text-sm text-muted-foreground">Process Optimization</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">1M+</div>
            <div className="text-sm text-muted-foreground">Users Served</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerProgression;
