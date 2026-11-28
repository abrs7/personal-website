import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PageMeta from '../../components/PageMeta';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectCard from './components/ProjectCard';
import ProjectFilter from './components/ProjectFilter';
import ProjectModal from './components/ProjectModal';
import GitHubStats from './components/GitHubStats';
import { usePortfolioData } from '../../context/PortfolioDataContext';

const Projects = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTechnology, setSelectedTechnology] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const { portfolio } = usePortfolioData();
  const projects = portfolio?.projects || [];


  // Get unique categories and technologies
  const categories = ['All', ...new Set(projects.map((p) => p?.category).filter(Boolean))];
  const technologies = ['All', ...new Set(projects.flatMap((p) => p?.technologies || []))];

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects?.filter((project) => {
      const categoryMatch = selectedCategory === 'All' || project?.category === selectedCategory;
      const technologyMatch = selectedTechnology === 'All' || project?.technologies?.includes(selectedTechnology);
      const statusMatch = selectedStatus === 'All' || project?.status === selectedStatus;

      return categoryMatch && technologyMatch && statusMatch;
    });
  }, [projects, selectedCategory, selectedTechnology, selectedStatus]);

  // Open matching project modal when navigated with a hash (e.g. /projects#mpesa)
  useEffect(() => {
    if (!location.hash) return;
    const slug = location.hash.replace('#', '');
    const matched = projects.find((p) => p.slug === slug);
    if (matched) {
      // Old hash links (/projects#mpesa) now resolve to the project's page.
      navigate(`/projects/${matched.slug}`, { replace: true });
    }
  }, [location.hash, projects, navigate]);

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setSelectedTechnology('All');
    setSelectedStatus('All');
  };

  const handleViewDemo = (project) => {
    if (project?.demoUrl) {
      window.open(project?.demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleViewCode = (project) => {
    if (project?.githubUrl) {
      window.open(project?.githubUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleViewDetails = (project) => {
    if (project?.slug) {
      navigate(`/projects/${project.slug}`);
      return;
    }
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Projects - Abraham Asrat | Software Engineer Portfolio"
        description="Explore Abraham Asrat's portfolio of software engineering projects including fintech solutions, ML systems, and enterprise applications with technical architecture and impact metrics."
        keywords="software engineer projects, fintech development, machine learning, microservices, full stack development, Abraham Asrat portfolio"
      />
      <Header />
      <main className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="Code" size={16} />
              <span>Technical Showcase</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Project <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Explore my collection of software engineering projects, from fintech super app backends and event-driven analytics pipelines to enterprise workflow automation and multi-vendor e-commerce platforms.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">1M+</div>
                <div className="text-sm text-muted-foreground">Users Served</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">20%</div>
                <div className="text-sm text-muted-foreground">Process Optimization</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>

          {/* Filter Section */}
          <ProjectFilter
            categories={categories}
            technologies={technologies}
            selectedCategory={selectedCategory}
            selectedTechnology={selectedTechnology}
            selectedStatus={selectedStatus}
            onCategoryChange={setSelectedCategory}
            onTechnologyChange={setSelectedTechnology}
            onStatusChange={setSelectedStatus}
            onClearFilters={handleClearFilters}
            projectCount={filteredProjects?.length} />


          {/* View Mode Toggle */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold text-foreground">
                Featured Projects
              </h2>
              <span className="text-sm text-muted-foreground">
                Showing {filteredProjects?.length} of {projects?.length} projects
              </span>
            </div>
            <div className="flex items-center space-x-2 bg-muted/30 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-brand ${
                viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`
                }>

                <Icon name="Grid3X3" size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-brand ${
                viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`
                }>

                <Icon name="List" size={16} />
              </button>
            </div>
          </div>

          {/* Projects Grid */}
          <div className={`grid gap-8 mb-16 ${
          viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`
          }>
            {filteredProjects?.map((project) =>
            <ProjectCard
              key={project?.id}
              project={project}
              onViewDemo={handleViewDemo}
              onViewCode={handleViewCode}
              onViewDetails={handleViewDetails} />

            )}
          </div>

          {/* No Results */}
          {filteredProjects?.length === 0 &&
          <div className="text-center py-16">
              <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No projects found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters to see more projects
              </p>
              <Button
              variant="outline"
              onClick={handleClearFilters}
              iconName="RotateCcw"
              iconPosition="left">

                Clear Filters
              </Button>
            </div>
          }

          {/* GitHub Stats Section */}
          <div className="mb-16">
            <GitHubStats />
          </div>

          {/* Call to Action */}
          <div className="text-center bg-card rounded-2xl border border-border p-12">
            <Icon name="Rocket" size={48} className="text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              I'm always excited to work on challenging projects that make a real impact. Let's discuss how we can bring your ideas to life with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Mail"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
                onClick={() => navigate('/contact#contact-form')}
              >
                Start a Project
              </Button>
              <a
                href="https://github.com/abrs7"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Github"
                  iconPosition="left"
                >
                  View All Code
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onViewDemo={handleViewDemo}
        onViewCode={handleViewCode} />

    </div>);

};

export default Projects;