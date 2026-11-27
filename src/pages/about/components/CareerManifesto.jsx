import React from 'react';
import Icon from '../../../components/AppIcon';

const CareerManifesto = () => {
  const values = [
    {
      id: 1,
      title: "Production Reliability",
      description: "I focus on turning slow APIs, flaky batch jobs, and hard-to-trace failures into observable, resilient systems with measurable uptime and latency improvements.",
      icon: "ShieldCheck",
      bgClass: "bg-primary/10",
      textClass: "text-primary"
    },
    {
      id: 2,
      title: "Business Impact",
      description: "Every service I architect—whether powering mobile money mini-apps, enterprise batch workflows, or e-commerce checkouts—exists to deliver tangible business value.",
      icon: "TrendingUp",
      bgClass: "bg-accent/10",
      textClass: "text-accent"
    },
    {
      id: 3,
      title: "Clean, Maintainable Architecture",
      description: "Strong object-oriented design, clear service boundaries, and pragmatic use of event-driven patterns keep codebases easy to evolve as teams and traffic grow.",
      icon: "Code2",
      bgClass: "bg-trust-builder/10",
      textClass: "text-trust-builder"
    },
    {
      id: 4,
      title: "Collaborative Mentorship",
      description: "From instructing Data Structures & Algorithms at A2SV to collaborating with remote US and local product teams, I believe great engineering lifts the entire team.",
      icon: "Users",
      bgClass: "bg-warning/10",
      textClass: "text-warning"
    }
  ];

  const principles = [
    {
      id: 1,
      principle: "Reliability & Observability First",
      description: "In payments and financial operations, silent failures are unacceptable. I prioritize structured event tracking, failure attribution, proactive alerting, and thorough testing."
    },
    {
      id: 2,
      principle: "Scale with Purpose",
      description: "Design for real traffic patterns—using PostgreSQL indexing, Redis caching, and Apache Kafka event pipelines where they deliver concrete throughput and latency wins."
    },
    {
      id: 3,
      principle: "Security by Design",
      description: "Authentication, authorization (Keycloak/OAuth2, RBAC), and API gateway controls (Apigee) are built into the foundation of every backend service."
    },
    {
      id: 4,
      principle: "Own the Full Lifecycle",
      description: "Great backend engineering doesn't stop at merging code—it spans CI/CD automation, containerization, cloud infrastructure, and production monitoring."
    }
  ];

  return (
    <section className="py-20 bg-background-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Engineering Philosophy
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Combining Java/Spring Boot backend craftsmanship, event-driven architecture, and strong product collaboration to ship dependable systems at scale.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 mb-16 shadow-brand">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Icon name="Target" size={32} className="text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Mission Statement</h3>
          </div>

          <blockquote className="text-xl lg:text-2xl text-center text-foreground leading-relaxed font-medium italic">
            "To engineer resilient backend platforms—from mobile money ecosystems to cloud-orchestrated workflows—that turn complex technical challenges into fast, reliable experiences for millions of users."
          </blockquote>

          <div className="flex justify-center mt-8">
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-trust-builder rounded-full"></div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Core Values</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div key={value.id} className="bg-card border border-border rounded-xl p-6 shadow-brand hover:shadow-brand-strong transition-brand">
                <div className="flex items-start space-x-4">
                  <div className={`flex items-center justify-center w-12 h-12 ${value.bgClass} rounded-lg flex-shrink-0`}>
                    <Icon name={value.icon} size={24} className={value.textClass} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-2">{value.title}</h4>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Principles */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Engineering Principles</h3>
          <div className="space-y-4">
            {principles.map((item, index) => (
              <div key={item.id} className="bg-card border border-border rounded-xl p-6 shadow-brand">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full flex-shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-1.5">{item.principle}</h4>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Goals */}
        <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 shadow-brand">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
              <Icon name="Compass" size={32} className="text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Looking Forward</h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 flex items-center">
                <Icon name="Rocket" size={20} className="mr-2 text-primary" />
                Current Focus
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2.5">
                  <Icon name="CheckCircle" size={16} className="text-trust-builder mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Architecting high-scale Java/Spring Boot payment and event-driven microservices</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Icon name="CheckCircle" size={16} className="text-trust-builder mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Building end-to-end observability and failure-attribution platforms across mobile and web</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Icon name="CheckCircle" size={16} className="text-trust-builder mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Collaborating with global and remote US-based engineering teams</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 flex items-center">
                <Icon name="Star" size={20} className="mr-2 text-accent" />
                Long-term Vision
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2.5">
                  <Icon name="Target" size={16} className="text-accent mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Drive Staff/Principal-level architecture in distributed fintech and payment systems</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Icon name="Target" size={16} className="text-accent mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Lead high-ownership engineering teams shipping products used by millions</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <Icon name="Target" size={16} className="text-accent mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Continue mentoring engineers across Africa and contributing to the tech community</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerManifesto;
