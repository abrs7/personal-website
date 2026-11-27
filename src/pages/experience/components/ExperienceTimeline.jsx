import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EXPERIENCES = [
  {
    id: 1,
    company: "Safaricom Ethiopia",
    companyLogo: "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/Mpesa_a8hahk.jpg",
    companyLogoAlt: "Safaricom Ethiopia M-PESA digital fintech channel",
    role: "Specialist – M-PESA Digital Channel Developer",
    duration: "Jan 2025 – Present",
    location: "Addis Ababa, Ethiopia",
    type: "Full-time",
    industries: ["fintech", "enterprise"],
    techGroups: ["java", "database", "cloud", "javascript"],
    impactLevels: ["high", "optimization"],
    description: "Design and build Java / Spring Boot microservices for the M-PESA super app serving 1M+ active users across core payment flows, push notifications, and mini-app backends.",
    achievements: [
      "Built high-throughput Java / Spring Boot microservices powering M-PESA super app digital channels for 1M+ active users",
      "Engineered event-driven analytics pipelines using Apache Kafka and PostgreSQL to track transaction flows and operational KPIs",
      "Designed and launched a cross-app event-tracking and failure-attribution platform spanning Kotlin, Flutter, and JS mini-apps with offline-first SDKs, Keycloak auth, Firebase Crashlytics, and automated Email/SMS/MS Teams alerts",
      "Built GraphQL APIs and mini-app backends including uShop to accelerate partner onboarding"
    ],
    technologies: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "GraphQL", "Docker", "Kubernetes", "Keycloak", "Firebase"],
    projects: [
      {
        name: "M-PESA Super App & Mini-App Backends",
        impact: "1M+ active users",
        description: "Core Java/Spring Boot services, push notifications, and uShop partner mini-app backends"
      },
      {
        name: "Cross-App Telemetry & Failure Attribution",
        impact: "Real-time alerting",
        description: "Offline-first event SDK and Kafka/PostgreSQL pipeline with automated failure routing"
      }
    ]
  },
  {
    id: 2,
    company: "Global Atlantic Financial Group",
    companyLogo: "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/GAFG_vzf2vi.png",
    companyLogoAlt: "Global Atlantic Financial Group automation and enterprise batch platform",
    role: "Control-M Engineer (Contract)",
    duration: "Sep 2024 – Sep 2025",
    location: "Remote (US Financial Services)",
    type: "Contract",
    industries: ["fintech", "enterprise"],
    techGroups: ["cloud", "python"],
    impactLevels: ["high", "optimization"],
    description: "Engineered enterprise batch orchestration and AWS Batch workflows for US financial services operations, maintaining 99.9% reliability across mission-critical jobs.",
    achievements: [
      "Automated 65+ mission-critical financial batch jobs with BMC Control-M and AWS Batch integration",
      "Streamlined operational processes by 20% through proactive scheduling, automated retries, and alert routing",
      "Maintained 99.9% batch pipeline uptime with comprehensive monitoring and incident escalation playbooks",
      "Collaborated remotely across US engineering and operations time zones"
    ],
    technologies: ["Control-M", "AWS Batch", "Python", "Shell Scripting", "CloudWatch", "Linux"],
    projects: [
      {
        name: "Enterprise Batch Automation Suite",
        impact: "65+ automated jobs",
        description: "End-to-end orchestration of financial settlement and reporting batch schedules"
      },
      {
        name: "AWS Batch & Monitoring Integration",
        impact: "99.9% uptime",
        description: "Cloud-native execution pipeline with real-time SLA monitoring and alerting"
      }
    ]
  },
  {
    id: 3,
    company: "Purpose Black Ethiopia",
    companyLogo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    companyLogoAlt: "Multi-vendor e-commerce platform engineering workspace",
    role: "Backend Developer",
    duration: "Sep 2023 – Oct 2024",
    location: "Addis Ababa, Ethiopia",
    type: "Full-time",
    industries: ["ecommerce", "enterprise"],
    techGroups: ["python", "database", "cloud"],
    impactLevels: ["high", "optimization"],
    description: "Architected and scaled the Python/Django backend for Kegeberew multi-vendor e-commerce platform serving 75K+ active users and 5K+ products.",
    achievements: [
      "Cut API response times by 35% through PostgreSQL indexing, query optimization, and Redis caching",
      "Integrated local payment gateways, increasing checkout transaction success rates by 25%",
      "Built Docker + GitHub Actions CI/CD pipelines on AWS (EC2, S3, RDS), cutting deployment time from 2 hours to 15 minutes",
      "Collaborated across multi-vendor e-commerce, job portal, and learning management platforms"
    ],
    technologies: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Docker", "AWS (EC2/S3/RDS)", "GitHub Actions"],
    projects: [
      {
        name: "Kegeberew Multi-Vendor E-Commerce",
        impact: "75K+ active users",
        description: "Multi-vendor marketplace backend managing 5K+ products and multi-gateway payments"
      },
      {
        name: "CI/CD & Cloud Infrastructure Modernization",
        impact: "2h → 15m deploys",
        description: "Containerized deployments and automated release workflows on AWS"
      }
    ]
  },
  {
    id: 4,
    company: "ArifPay Financial Technology",
    companyLogo: "https://images.unsplash.com/photo-1676275775487-4d5f46ab7f85",
    companyLogoAlt: "Fintech workspace representing ArifPay Financial Technology",
    role: "Software Engineer",
    duration: "May 2023 – Nov 2023",
    location: "Addis Ababa, Ethiopia",
    type: "Full-time",
    industries: ["fintech"],
    techGroups: ["python", "database"],
    impactLevels: ["medium", "optimization"],
    description: "Built multi-channel transaction-monitoring APIs, real-time analytics dashboards, and predictive forecasting services for Ethiopian fintech infrastructure.",
    achievements: [
      "Engineered REST APIs handling 15K+ requests/day at 99.5% uptime across payment channels",
      "Built a multi-channel transaction-monitoring system with live operational dashboards",
      "Developed an 87% accuracy transaction forecasting model to support capacity planning"
    ],
    technologies: ["Python", "Django", "REST APIs", "PostgreSQL", "Machine Learning", "Analytics"],
    projects: [
      {
        name: "Multi-Channel Transaction Monitor",
        impact: "15K+ req/day",
        description: "Real-time API and analytics dashboard tracking multi-channel payment reliability"
      },
      {
        name: "Transaction Volume Forecaster",
        impact: "87% accuracy",
        description: "Predictive modeling service for payment traffic forecasting and anomaly awareness"
      }
    ]
  },
  {
    id: 5,
    company: "BlackRock Consultancy",
    companyLogo: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    companyLogoAlt: "Modern consultancy office workspace",
    role: "Software Engineer",
    duration: "Feb 2023 – Sep 2023",
    location: "Addis Ababa, Ethiopia",
    type: "Full-time",
    industries: ["enterprise"],
    techGroups: ["javascript", "database"],
    impactLevels: ["medium", "optimization"],
    description: "Built a scalable Node.js and MongoDB student-management platform with role-based access control serving 2,000+ students.",
    achievements: [
      "Delivered a full-featured student-management platform serving 2K+ active students",
      "Reduced page load times by 40% via API pagination, indexing, and asset optimization",
      "Implemented granular Role-Based Access Control (RBAC) for administrators, faculty, and students"
    ],
    technologies: ["Node.js", "Express", "MongoDB", "JavaScript", "RBAC", "REST APIs"],
    projects: [
      {
        name: "Student Management Platform",
        impact: "2K+ students",
        description: "End-to-end academic management portal with RBAC and 40% faster page loads"
      }
    ]
  },
  {
    id: 6,
    company: "iCog Labs & BirLuz ICT Solutions",
    companyLogo: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    companyLogoAlt: "AI research and web engineering environment",
    role: "ML Intern (iCog Labs) & Web Developer (BirLuz ICT)",
    duration: "Jun 2021 – Jan 2023",
    location: "Addis Ababa, Ethiopia",
    type: "Internship / Contract",
    industries: ["enterprise", "ecommerce"],
    techGroups: ["python", "javascript"],
    impactLevels: ["medium"],
    description: "Applied deep learning to medical imaging at iCog Labs and built 10+ production web applications—including a telemedicine platform—at BirLuz ICT Solutions.",
    achievements: [
      "Trained a CNN medical-imaging classifier achieving 92% validation accuracy at iCog Labs",
      "Delivered 10+ responsive client web applications including a telemedicine platform at BirLuz ICT",
      "Built strong foundations in full-stack engineering, Python ML workflows, and client delivery"
    ],
    technologies: ["Python", "TensorFlow", "CNN", "JavaScript", "React", "HTML/CSS"],
    projects: [
      {
        name: "Medical Imaging CNN Classifier",
        impact: "92% val accuracy",
        description: "Deep learning classification pipeline built during AI research internship at iCog Labs"
      },
      {
        name: "Telemedicine & Client Web Suite",
        impact: "10+ sites shipped",
        description: "Production web portals and healthcare booking workflows for local businesses"
      }
    ]
  }
];

const ExperienceTimeline = ({ filters = { technology: 'all', industry: 'all', impact: 'all' }, onResetFilters }) => {
  const [expandedRole, setExpandedRole] = useState(1);

  const filteredExperiences = useMemo(() => {
    return EXPERIENCES.filter((exp) => {
      const techMatch = !filters.technology || filters.technology === 'all' || exp.techGroups.includes(filters.technology);
      const industryMatch = !filters.industry || filters.industry === 'all' || exp.industries.includes(filters.industry);
      const impactMatch = !filters.impact || filters.impact === 'all' || exp.impactLevels.includes(filters.impact);
      return techMatch && industryMatch && impactMatch;
    });
  }, [filters]);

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
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <Image
                      src={exp.companyLogo}
                      alt={exp.companyLogoAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center space-x-1">
                        <Icon name="Calendar" size={14} />
                        <span>{exp.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="MapPin" size={14} />
                        <span>{exp.location}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Briefcase" size={14} />
                        <span>{exp.type}</span>
                      </span>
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

              {/* Expanded Content */}
              {expandedRole === exp.id && (
                <div className="border-t border-border pt-4 space-y-6 animate-slide-up">
                  {/* Key Achievements */}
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

                  {/* Major Projects */}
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
                            <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full whitespace-nowrap">
                              {project.impact}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{project.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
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
