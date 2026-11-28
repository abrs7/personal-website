import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const splitLines = (text) =>
  String(text || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

const splitComma = (text) =>
  String(text || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const TextAreaField = ({ label, value, onChange, rows = 4, placeholder, helper }) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-medium text-foreground">{label}</label>
    <textarea
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
    />
    {helper && <p className="text-xs text-muted-foreground">{helper}</p>}
  </div>
);

const ModalShell = ({ title, onClose, onSubmit, isSaving, children }) => (
  <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
    <div className="bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-brand-strong">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50"
          aria-label="Close modal"
        >
          <Icon name="X" size={18} />
        </button>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col overflow-hidden flex-1">
        <div className="p-6 overflow-y-auto space-y-4">{children}</div>
        <div className="px-6 py-4 border-t border-border flex items-center justify-end space-x-3 bg-muted/20">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="default"
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
            className="bg-primary hover:bg-primary/90"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  </div>
);

export const WorkExperienceModal = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState({
    role: initial?.role || '',
    company: initial?.company || '',
    period: initial?.period || '',
    location: initial?.location || 'Addis Ababa, Ethiopia',
    type: initial?.type || 'Full-time',
    description: initial?.description || '',
    achievementsText: (initial?.achievements || []).join('\n'),
    technologiesText: (initial?.technologies || []).join(', '),
    icon: initial?.icon || 'Briefcase',
    badgeBgClass: initial?.badgeBgClass || 'bg-primary',
    companyLogo:
      initial?.companyLogo ||
      '',
    industriesText: (initial?.industries || ['fintech']).join(', '),
    techGroupsText: (initial?.techGroups || ['java', 'database']).join(', '),
    impactLevelsText: (initial?.impactLevels || ['high']).join(', '),
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave({
        role: form.role.trim(),
        company: form.company.trim(),
        period: form.period.trim(),
        location: form.location.trim(),
        type: form.type.trim(),
        description: form.description.trim(),
        achievements: splitLines(form.achievementsText),
        technologies: splitComma(form.technologiesText),
        icon: form.icon.trim() || 'Briefcase',
        badgeBgClass: form.badgeBgClass.trim() || 'bg-primary',
        companyLogo: form.companyLogo.trim(),
        companyLogoAlt: `${form.company.trim()} workspace`,
        industries: splitComma(form.industriesText),
        techGroups: splitComma(form.techGroupsText),
        impactLevels: splitComma(form.impactLevelsText),
        projects: initial?.projects || [],
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit Work Experience' : 'Add Work Experience'}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSaving={isSaving}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Role / Job Title"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          placeholder="Senior Backend Engineer"
          required
        />
        <Input
          label="Company"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          placeholder="Safaricom Ethiopia"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Period"
          value={form.period}
          onChange={(e) => setForm({ ...form, period: e.target.value })}
          placeholder="Jan 2025 – Present"
          required
        />
        <Input
          label="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          placeholder="Addis Ababa, Ethiopia"
        />
        <Input
          label="Employment Type"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          placeholder="Full-time / Contract"
        />
      </div>

      <TextAreaField
        label="Summary Description"
        rows={3}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        placeholder="Brief overview of your scope and ownership..."
      />

      <TextAreaField
        label="Key Achievements (one per line)"
        rows={5}
        value={form.achievementsText}
        onChange={(e) => setForm({ ...form, achievementsText: e.target.value })}
        placeholder="Built high-throughput Spring Boot microservices...\nReduced API latency by 35%..."
      />

      <Input
        label="Technologies (comma-separated)"
        value={form.technologiesText}
        onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
        placeholder="Java, Spring Boot, Apache Kafka, PostgreSQL, Docker"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Company Image URL"
          value={form.companyLogo}
          onChange={(e) => setForm({ ...form, companyLogo: e.target.value })}
          placeholder="https://..."
        />
        <Input
          label="Icon Name (Lucide)"
          value={form.icon}
          onChange={(e) => setForm({ ...form, icon: e.target.value })}
          placeholder="Smartphone, Building2, Code, CreditCard"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Industries (filter tags)"
          value={form.industriesText}
          onChange={(e) => setForm({ ...form, industriesText: e.target.value })}
          placeholder="fintech, enterprise, ecommerce"
        />
        <Input
          label="Tech Groups (filter tags)"
          value={form.techGroupsText}
          onChange={(e) => setForm({ ...form, techGroupsText: e.target.value })}
          placeholder="java, python, javascript, database, cloud"
        />
        <Input
          label="Impact Tags"
          value={form.impactLevelsText}
          onChange={(e) => setForm({ ...form, impactLevelsText: e.target.value })}
          placeholder="high, medium, optimization"
        />
      </div>
    </ModalShell>
  );
};

export const EducationModal = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState({
    degree: initial?.degree || '',
    institution: initial?.institution || '',
    location: initial?.location || '',
    period: initial?.period || '',
    description: initial?.description || '',
    courseworkText: (initial?.coursework || []).join('\n'),
    highlightsText: (initial?.highlights || []).join('\n'),
    logo:
      initial?.logo ||
      'https://res.cloudinary.com/dril6qcv0/image/upload/v1762088650/DMU_qewu5n.png',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave({
        degree: form.degree.trim(),
        institution: form.institution.trim(),
        location: form.location.trim(),
        period: form.period.trim(),
        description: form.description.trim(),
        coursework: splitLines(form.courseworkText),
        highlights: splitLines(form.highlightsText),
        logo: form.logo.trim(),
        logoAlt: `${form.institution.trim()} logo`,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit School / Education' : 'Add School / Education'}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSaving={isSaving}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Degree / Program"
          value={form.degree}
          onChange={(e) => setForm({ ...form, degree: e.target.value })}
          placeholder="B.Sc. in Computer Engineering"
          required
        />
        <Input
          label="School / University"
          value={form.institution}
          onChange={(e) => setForm({ ...form, institution: e.target.value })}
          placeholder="Debre Markos University"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          placeholder="Debre Markos, Ethiopia"
        />
        <Input
          label="Period"
          value={form.period}
          onChange={(e) => setForm({ ...form, period: e.target.value })}
          placeholder="2018 – 2023"
          required
        />
      </div>

      <TextAreaField
        label="Description"
        rows={3}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextAreaField
          label="Core Coursework (one per line)"
          rows={5}
          value={form.courseworkText}
          onChange={(e) => setForm({ ...form, courseworkText: e.target.value })}
        />
        <TextAreaField
          label="Highlights (one per line)"
          rows={5}
          value={form.highlightsText}
          onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
        />
      </div>

      <Input
        label="School Logo URL"
        value={form.logo}
        onChange={(e) => setForm({ ...form, logo: e.target.value })}
        placeholder="https://..."
      />
    </ModalShell>
  );
};

export const CertificateModal = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: initial?.name || '',
    issuer: initial?.issuer || '',
    type: initial?.type || 'Certification',
    icon: initial?.icon || 'Award',
    description: initial?.description || '',
    skillsText: (initial?.skills || []).join(', '),
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave({
        name: form.name.trim(),
        issuer: form.issuer.trim(),
        type: form.type.trim() || 'Certification',
        icon: form.icon.trim() || 'Award',
        description: form.description.trim(),
        skills: splitComma(form.skillsText),
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit Certificate' : 'Add Certificate'}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSaving={isSaving}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Certificate / Title"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="AWS Certified Solutions Architect"
          required
        />
        <Input
          label="Issuer / Organization"
          value={form.issuer}
          onChange={(e) => setForm({ ...form, issuer: e.target.value })}
          placeholder="Coursera / AWS / A2SV"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Category Badge"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          placeholder="Certification / Community & Mentorship"
        />
        <Input
          label="Icon Name (Lucide)"
          value={form.icon}
          onChange={(e) => setForm({ ...form, icon: e.target.value })}
          placeholder="Award, Layers, Brain, Code2, Users"
        />
      </div>

      <TextAreaField
        label="Description"
        rows={3}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <Input
        label="Skills (comma-separated)"
        value={form.skillsText}
        onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
        placeholder="System Design, Java, Cloud Architecture"
      />
    </ModalShell>
  );
};

export const RecommendationModal = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: initial?.name || '',
    initials: initial?.initials || '',
    role: initial?.role || '',
    relationship: initial?.relationship || 'Managed Abraham directly',
    date: initial?.date || '',
    paragraphsText: (initial?.paragraphs || []).join('\n\n'),
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const paragraphs = form.paragraphsText
        .split(/\n\s*\n|\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      await onSave({
        name: form.name.trim(),
        initials: form.initials.trim(),
        role: form.role.trim(),
        relationship: form.relationship.trim(),
        date: form.date.trim(),
        paragraphs,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit Recommendation' : 'Add Recommendation'}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSaving={isSaving}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Input
            label="Recommender Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Bemnet Zenabu"
            required
          />
        </div>
        <Input
          label="Initials (optional)"
          value={form.initials}
          onChange={(e) => setForm({ ...form, initials: e.target.value })}
          placeholder="Auto (e.g. BZ)"
        />
      </div>

      <Input
        label="Title / Headline"
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
        placeholder="Co-Founder at Clearvia"
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Relationship"
          value={form.relationship}
          onChange={(e) => setForm({ ...form, relationship: e.target.value })}
          placeholder="Managed Abraham directly"
        />
        <Input
          label="Date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          placeholder="October 24, 2024"
        />
      </div>

      <TextAreaField
        label="Recommendation Text (separate paragraphs with new lines)"
        rows={7}
        value={form.paragraphsText}
        onChange={(e) => setForm({ ...form, paragraphsText: e.target.value })}
        placeholder="Paste the recommendation text here..."
      />
    </ModalShell>
  );
};

const slugify = (text) =>
  String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const ProjectModal = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState({
    slug: initial?.slug || '',
    title: initial?.title || '',
    category: initial?.category || 'Backend',
    type: initial?.type || 'Backend API',
    status: initial?.status || 'Live',
    image: initial?.image || '',
    imageAlt: initial?.imageAlt || '',
    description: initial?.description || '',
    fullDescription: initial?.fullDescription || '',
    technologies: (initial?.technologies || []).join(', '),
    demoUrl: initial?.demoUrl || '',
    githubUrl: initial?.githubUrl || '',
    metrics: (initial?.metrics || []).map((m) => `${m?.value} | ${m?.label}`).join('\n'),
    features: (initial?.features || []).join('\n'),
    businessImpact: initial?.businessImpact || '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required.');
      return;
    }
    // Slug drives the project's URL; derive it from the title when left blank.
    const slug = slugify(form.slug || form.title);
    if (!slug) {
      setError('Could not build a URL slug — add letters or numbers to the title.');
      return;
    }

    setIsSaving(true);
    setError('');
    try {
      await onSave({
        slug,
        title: form.title.trim(),
        category: form.category.trim() || 'Backend',
        type: form.type.trim() || 'Backend API',
        status: form.status.trim() || 'Live',
        image: form.image.trim(),
        imageAlt: form.imageAlt.trim(),
        description: form.description.trim(),
        fullDescription: form.fullDescription.trim(),
        technologies: splitComma(form.technologies),
        demoUrl: form.demoUrl.trim() || null,
        githubUrl: form.githubUrl.trim() || null,
        metrics: splitLines(form.metrics).map((line) => {
          const [value, ...rest] = line.split('|');
          return { value: (value || '').trim(), label: rest.join('|').trim() };
        }),
        features: splitLines(form.features),
        businessImpact: form.businessImpact.trim(),
      });
    } catch (err) {
      setError(err?.message || 'Could not save project.');
      setIsSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit Project' : 'Add Project'}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSaving={isSaving}
    >
      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 flex items-start gap-2">
          <Icon name="AlertCircle" size={16} className="text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <Input
        label="Title"
        value={form.title}
        onChange={(e) => set('title', e.target.value)}
        placeholder="Safaricom M-PESA Super App Backend"
        required
      />

      <div className="space-y-1.5">
        <Input
          label="URL slug"
          value={form.slug}
          onChange={(e) => set('slug', e.target.value)}
          placeholder={slugify(form.title) || 'my-project'}
        />
        <p className="text-xs text-muted-foreground">
          Page address: /projects/<span className="text-foreground font-mono">
            {slugify(form.slug || form.title) || '…'}
          </span>
          {' '}— leave blank to build it from the title.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Input label="Category" value={form.category} onChange={(e) => set('category', e.target.value)} placeholder="Fintech" />
        <Input label="Type" value={form.type} onChange={(e) => set('type', e.target.value)} placeholder="Backend API" />
        <Input label="Status" value={form.status} onChange={(e) => set('status', e.target.value)} placeholder="Live" />
      </div>

      <TextAreaField
        label="Short description"
        rows={3}
        value={form.description}
        onChange={(e) => set('description', e.target.value)}
        helper="Shown on the project card and used as the page meta description."
      />

      <TextAreaField
        label="Full description"
        rows={6}
        value={form.fullDescription}
        onChange={(e) => set('fullDescription', e.target.value)}
        helper="Shown on the project page. Blank lines separate paragraphs."
      />

      <Input
        label="Technologies"
        value={form.technologies}
        onChange={(e) => set('technologies', e.target.value)}
        placeholder="Java, Spring Boot, PostgreSQL"
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Live demo URL" value={form.demoUrl} onChange={(e) => set('demoUrl', e.target.value)} placeholder="https://… (optional)" />
        <Input label="Source code URL" value={form.githubUrl} onChange={(e) => set('githubUrl', e.target.value)} placeholder="https://github.com/… (optional)" />
      </div>

      <Input label="Cover image URL" value={form.image} onChange={(e) => set('image', e.target.value)} placeholder="https://…" />
      <Input label="Cover image alt text" value={form.imageAlt} onChange={(e) => set('imageAlt', e.target.value)} />

      <TextAreaField
        label="Metrics"
        rows={4}
        value={form.metrics}
        onChange={(e) => set('metrics', e.target.value)}
        placeholder={'1M+ | Active Users\n99.9% | Uptime'}
        helper="One per line, as: value | label"
      />

      <TextAreaField
        label="Key features"
        rows={5}
        value={form.features}
        onChange={(e) => set('features', e.target.value)}
        helper="One feature per line."
      />

      <TextAreaField
        label="Impact"
        rows={4}
        value={form.businessImpact}
        onChange={(e) => set('businessImpact', e.target.value)}
        helper="What the work changed in measurable terms."
      />
    </ModalShell>
  );
};
