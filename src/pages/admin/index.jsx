import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../../components/PageMeta';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import {
  getAdminToken,
  adminVerifySession,
  adminLogout,
  adminCreateExperience,
  adminUpdateExperience,
  adminDeleteExperience,
  adminCreateEducation,
  adminUpdateEducation,
  adminDeleteEducation,
  adminCreateCertificate,
  adminUpdateCertificate,
  adminDeleteCertificate,
  adminCreateRecommendation,
  adminUpdateRecommendation,
  adminDeleteRecommendation,
  adminCreateProject,
  adminUpdateProject,
  adminDeleteProject,
  showNotice,
} from '../../utils/api';
import AdminLogin from './components/AdminLogin';
import SmtpPanel from './components/SmtpPanel';
import ProfilePanel from './components/ProfilePanel';
import {
  WorkExperienceModal,
  EducationModal,
  CertificateModal,
  RecommendationModal,
  ProjectModal,
} from './components/CrudModals';

const TABS = [
  { id: 'profile', label: 'Profile', icon: 'UserCircle' },
  { id: 'projects', label: 'Projects', icon: 'FolderGit2' },
  { id: 'experience', label: 'Work Experience', icon: 'Briefcase' },
  { id: 'education', label: 'Schools / Education', icon: 'GraduationCap' },
  { id: 'certificates', label: 'Certificates', icon: 'Award' },
  { id: 'recommendations', label: 'Recommendations', icon: 'MessageSquareQuote' },
  { id: 'smtp', label: 'SMTP Configuration', icon: 'Mail' },
];

const AdminPage = () => {
  const { portfolio, isRemoteLoaded, refreshPortfolio } = usePortfolioData();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('experience');
  const [modalState, setModalState] = useState({ type: null, item: null });
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      if (!getAdminToken()) {
        setAuthChecking(false);
        return;
      }
      try {
        const res = await adminVerifySession();
        if (res?.authenticated) {
          setAdminUser(res.username);
          await refreshPortfolio();
        }
      } catch {
        adminLogout();
        setAdminUser(null);
      } finally {
        setAuthChecking(false);
      }
    };
    checkSession();
  }, [refreshPortfolio]);

  const handleLoginSuccess = async (data) => {
    setAdminUser(data?.username || 'admin');
    await refreshPortfolio();
    showNotice(`Signed in as ${data?.username || 'admin'}.`, 'success');
  };

  const handleLogout = () => {
    adminLogout();
    setAdminUser(null);
    showNotice('Signed out of Admin Portal.', 'success');
  };

  const handleSaveItem = async (type, payload) => {
    const existing = modalState.item;
    try {
      if (type === 'experience') {
        if (existing) await adminUpdateExperience(existing.id, payload);
        else await adminCreateExperience(payload);
      } else if (type === 'education') {
        if (existing) await adminUpdateEducation(existing.id, payload);
        else await adminCreateEducation(payload);
      } else if (type === 'certificates') {
        if (existing) await adminUpdateCertificate(existing.id, payload);
        else await adminCreateCertificate(payload);
      } else if (type === 'recommendations') {
        if (existing) await adminUpdateRecommendation(existing.id, payload);
        else await adminCreateRecommendation(payload);
      } else if (type === 'projects') {
        if (existing) await adminUpdateProject(existing.id, payload);
        else await adminCreateProject(payload);
      }
      await refreshPortfolio();
      setModalState({ type: null, item: null });
      showNotice(existing ? 'Entry updated successfully.' : 'Entry added successfully.', 'success');
    } catch (err) {
      if (err?.status === 401) {
        setAdminUser(null);
      }
      showNotice(err?.message || 'Failed to save changes.', 'error');
      throw err;
    }
  };

  const handleDeleteItem = async (type, id, label) => {
    if (!window.confirm(`Delete "${label}"? This action cannot be undone.`)) {
      return;
    }
    setBusyId(`${type}-${id}`);
    try {
      if (type === 'experience') await adminDeleteExperience(id);
      else if (type === 'education') await adminDeleteEducation(id);
      else if (type === 'certificates') await adminDeleteCertificate(id);
      else if (type === 'recommendations') await adminDeleteRecommendation(id);
      else if (type === 'projects') await adminDeleteProject(id);
      await refreshPortfolio();
      showNotice('Entry deleted.', 'success');
    } catch (err) {
      if (err?.status === 401) {
        setAdminUser(null);
      }
      showNotice(err?.message || 'Failed to delete entry.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
        Verifying admin session...
      </div>
    );
  }

  if (!adminUser) {
    return (
      <>
        <PageMeta title="Admin Sign In - Abraham Asrat" description="Portfolio administration sign in." noindex />
        <AdminLogin onSuccess={handleLoginSuccess} />
      </>
    );
  }

  const experiences = portfolio?.work_experiences || [];
  const projects = portfolio?.projects || [];
  const schools = portfolio?.education || [];
  const certificates = portfolio?.certificates || [];
  const recommendations = portfolio?.recommendations || [];

  return (
    <div className="min-h-screen bg-background">
      <PageMeta title="Admin Dashboard - Abraham Asrat" description="Manage portfolio content and SMTP settings." noindex />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
              <Icon name="ShieldCheck" size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight">
                Portfolio Admin CMS
              </h1>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <span>Signed in as <strong className="text-foreground">{adminUser}</strong></span>
                <span>•</span>
                <span className={isRemoteLoaded ? 'text-success' : 'text-warning'}>
                  {isRemoteLoaded ? 'FastAPI Connected' : 'Local Fallback'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Link to="/about">
              <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="right">
                View About
              </Button>
            </Link>
            <Link to="/experience">
              <Button variant="ghost" size="sm">
                Experience
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              iconName="LogOut"
              iconPosition="left"
              onClick={handleLogout}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-border pb-4">
          {TABS.map((tab) => {
            const count =
              tab.id === 'experience'
                ? experiences.length
                : tab.id === 'education'
                ? schools.length
                : tab.id === 'certificates'
                ? certificates.length
                : tab.id === 'recommendations'
                ? recommendations.length
                : null;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-brand ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-brand'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted/40'
                }`}
              >
                <Icon name={tab.icon} size={16} />
                <span>{tab.label}</span>
                {count !== null && (
                  <span
                    className={`px-1.5 py-0.5 text-xs rounded-full ${
                      activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Work Experience Tab */}
        {activeTab === 'profile' && <ProfilePanel />}

        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Projects</h2>
                <p className="text-sm text-muted-foreground">
                  Each project gets its own page at /projects/&lt;slug&gt;.
                </p>
              </div>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
                onClick={() => setModalState({ type: 'projects', item: null })}
              >
                Add Project
              </Button>
            </div>

            <div className="space-y-4">
              {projects.length === 0 && (
                <div className="bg-card border border-border rounded-xl p-8 text-center text-muted-foreground">
                  No projects yet. Add your first one.
                </div>
              )}
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-foreground">{proj.title}</h3>
                      {proj.status && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-success/10 text-success font-medium">
                          {proj.status}
                        </span>
                      )}
                      {proj.category && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                          {proj.category}
                        </span>
                      )}
                    </div>
                    <a
                      href={`/projects/${proj.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-mono"
                    >
                      /projects/{proj.slug}
                      <Icon name="ExternalLink" size={13} />
                    </a>
                    <p className="text-sm text-muted-foreground line-clamp-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {(proj.technologies || []).slice(0, 8).map((t, idx) => (
                        <span key={idx} className="text-xs bg-muted/40 text-foreground px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Pencil"
                      iconPosition="left"
                      onClick={() => setModalState({ type: 'projects', item: proj })}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Trash2"
                      loading={busyId === `projects-${proj.id}`}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteItem('projects', proj.id, proj.title)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Work Experience</h2>
                <p className="text-sm text-muted-foreground">
                  Synced across both the About page timeline and the Experience page.
                </p>
              </div>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
                onClick={() => setModalState({ type: 'experience', item: null })}
              >
                Add Experience
              </Button>
            </div>

            <div className="space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium">
                      {exp.company} {exp.location ? `• ${exp.location}` : ''} {exp.type ? `• ${exp.type}` : ''}
                    </p>
                    <p className="text-sm text-muted-foreground">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {(exp.technologies || []).map((t, idx) => (
                        <span key={idx} className="text-xs bg-muted/40 text-foreground px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Pencil"
                      iconPosition="left"
                      onClick={() => setModalState({ type: 'experience', item: exp })}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Trash2"
                      loading={busyId === `experience-${exp.id}`}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteItem('experience', exp.id, `${exp.role} at ${exp.company}`)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education / Schools Tab */}
        {activeTab === 'education' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Schools &amp; Education</h2>
                <p className="text-sm text-muted-foreground">
                  Manage universities, degrees, coursework, and academic highlights.
                </p>
              </div>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
                onClick={() => setModalState({ type: 'education', item: null })}
              >
                Add School
              </Button>
            </div>

            <div className="space-y-4">
              {schools.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium">
                      {edu.institution} {edu.location ? `• ${edu.location}` : ''}
                    </p>
                    <p className="text-sm text-muted-foreground">{edu.description}</p>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Pencil"
                      iconPosition="left"
                      onClick={() => setModalState({ type: 'education', item: edu })}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Trash2"
                      loading={busyId === `education-${edu.id}`}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteItem('education', edu.id, `${edu.degree} - ${edu.institution}`)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === 'certificates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Certificates &amp; Community</h2>
                <p className="text-sm text-muted-foreground">
                  Add, edit, or delete certifications, specializations, and mentorship roles.
                </p>
              </div>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
                onClick={() => setModalState({ type: 'certificates', item: null })}
              >
                Add Certificate
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-foreground">{cert.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent whitespace-nowrap">
                        {cert.type}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium">{cert.issuer}</p>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(cert.skills || []).map((s, idx) => (
                        <span key={idx} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-end space-x-2 pt-3 border-t border-border">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Pencil"
                      iconPosition="left"
                      onClick={() => setModalState({ type: 'certificates', item: cert })}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Trash2"
                      loading={busyId === `certificates-${cert.id}`}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteItem('certificates', cert.id, cert.name)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations Tab */}
        {activeTab === 'recommendations' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Recommendations</h2>
                <p className="text-sm text-muted-foreground">
                  Manage LinkedIn and colleague recommendations shown on the About page carousel.
                </p>
              </div>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
                onClick={() => setModalState({ type: 'recommendations', item: null })}
              >
                Add Recommendation
              </Button>
            </div>

            <div className="space-y-4">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                        {rec.initials}
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">{rec.name}</h3>
                        <p className="text-xs text-muted-foreground">{rec.role}</p>
                        <p className="text-xs text-primary">
                          {[rec.relationship, rec.date].filter(Boolean).join(' • ')}
                        </p>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-2 pt-1">
                      {(rec.paragraphs || []).map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Pencil"
                      iconPosition="left"
                      onClick={() => setModalState({ type: 'recommendations', item: rec })}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Trash2"
                      loading={busyId === `recommendations-${rec.id}`}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteItem('recommendations', rec.id, rec.name)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SMTP Tab */}
        {activeTab === 'smtp' && <SmtpPanel />}
      </main>

      {/* Modals */}
      {modalState.type === 'projects' && (
        <ProjectModal
          initial={modalState.item}
          onClose={() => setModalState({ type: null, item: null })}
          onSave={(payload) => handleSaveItem('projects', payload)}
        />
      )}
      {modalState.type === 'experience' && (
        <WorkExperienceModal
          initial={modalState.item}
          onClose={() => setModalState({ type: null, item: null })}
          onSave={(payload) => handleSaveItem('experience', payload)}
        />
      )}
      {modalState.type === 'education' && (
        <EducationModal
          initial={modalState.item}
          onClose={() => setModalState({ type: null, item: null })}
          onSave={(payload) => handleSaveItem('education', payload)}
        />
      )}
      {modalState.type === 'certificates' && (
        <CertificateModal
          initial={modalState.item}
          onClose={() => setModalState({ type: null, item: null })}
          onSave={(payload) => handleSaveItem('certificates', payload)}
        />
      )}
      {modalState.type === 'recommendations' && (
        <RecommendationModal
          initial={modalState.item}
          onClose={() => setModalState({ type: null, item: null })}
          onSave={(payload) => handleSaveItem('recommendations', payload)}
        />
      )}
    </div>
  );
};

export default AdminPage;
