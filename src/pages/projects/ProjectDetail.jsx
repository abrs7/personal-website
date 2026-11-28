import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageMeta from '../../components/PageMeta';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import Button from '../../components/ui/Button';
import { usePortfolioData } from '../../context/PortfolioDataContext';

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { portfolio } = usePortfolioData();

  const projects = portfolio?.projects || [];
  const project = useMemo(
    () => projects.find((p) => p?.slug === slug),
    [projects, slug]
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <PageMeta title="Project not found | Abraham Asrat" noindex />
        <Header />
        <main className="pt-32 pb-24">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-5">
              <Icon name="SearchX" size={26} className="text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-3">Project not found</h1>
            <p className="text-muted-foreground mb-8">
              This project may have been renamed or removed.
            </p>
            <Button variant="default" iconName="ArrowLeft" iconPosition="left" onClick={() => navigate('/projects')}>
              Back to all projects
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const paragraphs = String(project.fullDescription || project.description || '')
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title={`${project.title} | Abraham Asrat`}
        description={project.description || `${project.title} — project case study.`}
        keywords={(project.technologies || []).join(', ')}
        ogType="article"
      />
      <Header />

      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex items-center gap-2 text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-brand">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/projects" className="hover:text-foreground transition-brand">Projects</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium truncate max-w-[16rem]">{project.title}</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {project.category && (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                {project.category}
              </span>
            )}
            {project.status && (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success border border-success/20">
                {project.status}
              </span>
            )}
            {project.type && (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                {project.type}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {project.title}
          </h1>
          {project.description && (
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-3xl">
              {project.description}
            </p>
          )}

          {/* Links */}
          {(project.demoUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3 mb-10">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="default" iconName="ExternalLink" iconPosition="left" className="bg-cta hover:bg-cta/90 text-white">
                    Live Demo
                  </Button>
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" iconName="Github" iconPosition="left">
                    View Code
                  </Button>
                </a>
              )}
            </div>
          )}

          {/* Cover image */}
          {project.image && (
            <div className="rounded-xl overflow-hidden border border-border mb-10 bg-muted">
              <Image
                src={project.image}
                alt={project.imageAlt || project.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Metrics */}
          {Array.isArray(project.metrics) && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {project.metrics.map((m, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-5 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{m?.value}</div>
                  <div className="text-sm text-muted-foreground">{m?.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              {paragraphs.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                  <div className="space-y-4">
                    {paragraphs.map((p, i) => (
                      <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
                    ))}
                  </div>
                </section>
              )}

              {Array.isArray(project.features) && project.features.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Key Features</h2>
                  <ul className="space-y-3">
                    {project.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Icon name="CheckCircle2" size={18} className="text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.businessImpact && (
                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Impact</h2>
                  <p className="text-muted-foreground leading-relaxed">{project.businessImpact}</p>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-2">Interested in this work?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Happy to walk through the architecture and trade-offs.
                </p>
                <Button variant="default" fullWidth iconName="Mail" iconPosition="left" onClick={() => navigate('/contact')}>
                  Get in touch
                </Button>
              </div>
            </aside>
          </div>

          <div className="mt-14 pt-8 border-t border-border">
            <Link to="/projects" className="inline-flex items-center gap-2 text-primary hover:underline">
              <Icon name="ArrowLeft" size={16} />
              All projects
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
