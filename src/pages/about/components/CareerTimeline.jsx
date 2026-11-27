import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CareerTimeline = () => {
  const [expandedItem, setExpandedItem] = useState(1);

  const timelineData = [
    {
      id: 1,
      period: "Jan 2025 – Present",
      role: "Specialist – M-PESA Digital Channel Developer",
      company: "Safaricom Ethiopia",
      location: "Addis Ababa, Ethiopia",
      type: "Full-time",
      description: "Owning Java/Spring Boot backend services powering the M-PESA super app for 1M+ active users across back-office, push notifications, mini-app integrations, and real-time analytics.",
      achievements: [
        "Own Java/Spring Boot backend services behind the M-PESA super app serving 1M+ active users",
        "Operate the push-notification infrastructure delivering transactional and engagement messages",
        "Build and integrate mini-app backends (including uShop) enabling in-app payments and remittance journeys",
        "Maintain the event-driven analytics pipeline on Apache Kafka and PostgreSQL for product and business reporting",
        "Implemented GraphQL APIs and database query optimizations improving platform response times",
        "Leading design of a cross-app event-tracking and failure-attribution platform for native (Kotlin, Flutter) apps and JS mini-apps with offline-first SDK, Firebase Crashlytics, Keycloak dashboards, and multi-channel alerting"
      ],
      technologies: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "GraphQL", "Redis", "Keycloak", "Docker", "Kubernetes"],
      icon: "Smartphone",
      badgeBgClass: "bg-primary"
    },
    {
      id: 2,
      period: "Sep 2024 – Sep 2025",
      role: "Control-M Engineer",
      company: "Global Atlantic Financial Group",
      location: "Remote (US Financial Services)",
      type: "Contract",
      description: "Engineered enterprise batch orchestration and cloud job automation for critical US financial services workloads.",
      achievements: [
        "Automated 65+ batch jobs with Control-M orchestration, streamlining operational workflows",
        "Integrated workflows with AWS Batch for scalable, cost-aware cloud job processing",
        "Strengthened monitoring and alerting to sustain 99.9% uptime on critical financial batch processes"
      ],
      technologies: ["Control-M", "AWS Batch", "AWS CloudWatch", "Python", "CI/CD"],
      icon: "Building2",
      badgeBgClass: "bg-accent"
    },
    {
      id: 3,
      period: "Sep 2023 – Oct 2024",
      role: "Backend Developer",
      company: "Purpose Black Ethiopia",
      location: "Addis Ababa, Ethiopia",
      type: "Full-time",
      description: "Architected and scaled multi-vendor e-commerce backend systems and DevOps pipelines (including Kegeberew E-commerce).",
      achievements: [
        "Built a multi-vendor e-commerce platform (Python/Django) serving 75K+ active users and a 5K+ product catalog",
        "Cut API response times by 35% through database indexing, query optimization, and Redis caching",
        "Integrated multiple payment gateways, raising transaction success rate by 25%",
        "Introduced Docker and GitHub Actions CI/CD on AWS (EC2, S3, RDS), cutting deployment time from 2 hours to 15 minutes"
      ],
      technologies: ["Python", "Django", "PostgreSQL", "Redis", "Docker", "AWS", "GitHub Actions"],
      icon: "ShoppingBag",
      badgeBgClass: "bg-trust-builder"
    },
    {
      id: 4,
      period: "May 2023 – Nov 2023",
      role: "Software Engineer",
      company: "ArifPay Financial Technology",
      location: "Addis Ababa, Ethiopia",
      type: "Full-time",
      description: "Developed payment monitoring APIs, real-time analytics dashboards, and predictive forecasting models across payment channels.",
      achievements: [
        "Engineered a multi-channel transaction-monitoring system with real-time analytics dashboard",
        "Built REST APIs handling 15K+ requests/day at 99.5% uptime",
        "Delivered a forecasting model achieving 87% accuracy for volume and regional distribution"
      ],
      technologies: ["Python", "REST APIs", "PostgreSQL", "Machine Learning", "Analytics"],
      icon: "CreditCard",
      badgeBgClass: "bg-warning"
    },
    {
      id: 5,
      period: "Feb 2023 – Sep 2023",
      role: "Software Engineer",
      company: "BlackRock Consultancy",
      location: "Addis Ababa, Ethiopia",
      type: "Full-time",
      description: "Built scalable educational management web platforms with role-based security and performance tuning.",
      achievements: [
        "Built a Node.js / MongoDB student-management platform for 2K+ students",
        "Reduced page load times by 40% through backend and query optimizations",
        "Implemented role-based access control and authentication for students, instructors, and admins"
      ],
      technologies: ["Node.js", "MongoDB", "JavaScript", "REST APIs", "RBAC"],
      icon: "Code",
      badgeBgClass: "bg-primary"
    },
    {
      id: 6,
      period: "Jun 2021 – Jan 2023",
      role: "ML Intern & Web Developer",
      company: "iCog Labs · BirLuz ICT Solutions",
      location: "Addis Ababa, Ethiopia",
      type: "Internship & Full-time",
      description: "Early engineering roles spanning applied deep learning research and full-stack web delivery for diverse client industries.",
      achievements: [
        "Built a CNN-based medical-imaging classifier achieving 92% validation accuracy at iCog Labs",
        "Shipped 10+ client websites including a telemedicine platform at BirLuz ICT Solutions"
      ],
      technologies: ["Python", "Deep Learning (CNN)", "JavaScript", "HTML/CSS", "Web Development"],
      icon: "Rocket",
      badgeBgClass: "bg-accent"
    }
  ];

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
                <div className={`hidden sm:flex relative z-10 items-center justify-center w-16 h-16 ${item.badgeBgClass} rounded-full shadow-brand flex-shrink-0`}>
                  <Icon name={item.icon} size={24} className="text-white" />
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
                        <span>•</span>
                        <span>{item.location}</span>
                        <span>•</span>
                        <span className="text-primary font-medium">{item.type}</span>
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

                  {/* Expanded Content */}
                  {expandedItem === item.id && (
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
