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
      'https://images.unsplash.com/photo-1497366216548-37526070297c',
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
