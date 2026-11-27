import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import {
  adminGetSmtpConfig,
  adminUpdateSmtpConfig,
  adminSendTestEmail,
  showNotice,
} from '../../../utils/api';

const SmtpPanel = () => {
  const [form, setForm] = useState({
    smtp_server: 'smtp.gmail.com',
    smtp_port: 587,
    smtp_username: '',
    smtp_password: '',
    to_email: '',
    use_tls: true,
  });
  const [hasSavedPassword, setHasSavedPassword] = useState(false);
  const [maskedPassword, setMaskedPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [testRecipient, setTestRecipient] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const loadConfig = async () => {
    setIsLoading(true);
    try {
      const cfg = await adminGetSmtpConfig();
      setForm({
        smtp_server: cfg.smtp_server || 'smtp.gmail.com',
        smtp_port: cfg.smtp_port || 587,
        smtp_username: cfg.smtp_username || '',
        smtp_password: '',
        to_email: cfg.to_email || '',
        use_tls: cfg.use_tls !== false,
      });
      setHasSavedPassword(Boolean(cfg.has_password));
      setMaskedPassword(cfg.masked_password || '');
      setTestRecipient(cfg.to_email || cfg.smtp_username || '');
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Failed to load SMTP configuration.' });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadConfig();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setStatusMsg(null);
    try {
      const res = await adminUpdateSmtpConfig({
        smtp_server: form.smtp_server.trim(),
        smtp_port: Number(form.smtp_port) || 587,
        smtp_username: form.smtp_username.trim(),
        smtp_password: form.smtp_password ? form.smtp_password : null,
        to_email: form.to_email.trim(),
        use_tls: Boolean(form.use_tls),
      });
      setHasSavedPassword(Boolean(res?.config?.has_password));
      setMaskedPassword(res?.config?.masked_password || '');
      setForm((prev) => ({ ...prev, smtp_password: '' }));
      setStatusMsg({ type: 'success', text: 'SMTP configuration saved and applied immediately to /api/contact.' });
      showNotice('SMTP configuration saved.', 'success');
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Failed to save SMTP settings.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestEmail = async () => {
    setIsTesting(true);
    setStatusMsg(null);
    try {
      const res = await adminSendTestEmail(testRecipient.trim() || null);
      setStatusMsg({ type: 'success', text: res?.message || 'Test email sent!' });
      showNotice('Test email sent successfully!', 'success');
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Test email failed.' });
    } finally {
      setIsTesting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        Loading SMTP configuration...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground flex items-center space-x-2">
              <Icon name="Mail" size={20} className="text-primary" />
              <span>SMTP Email Configuration</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Configure the SMTP server used by the Contact Form (<code>POST /api/contact</code>).
              Credentials are stored locally on the FastAPI server in <code>backend/data/smtp_config.json</code> (gitignored).
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
              hasSavedPassword && form.smtp_username
                ? 'bg-success/10 text-success border border-success/20'
                : 'bg-warning/10 text-warning border border-warning/20'
            }`}
          >
            {hasSavedPassword && form.smtp_username ? 'Configured' : 'Needs Credentials'}
          </span>
        </div>

        {statusMsg && (
          <div
            className={`mb-6 p-4 rounded-lg border flex items-start space-x-2.5 text-sm ${
              statusMsg.type === 'success'
                ? 'bg-success/10 border-success/30 text-success'
                : 'bg-destructive/10 border-destructive/30 text-destructive'
            }`}
          >
            <Icon
              name={statusMsg.type === 'success' ? 'CheckCircle' : 'AlertCircle'}
              size={18}
              className="flex-shrink-0 mt-0.5"
            />
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Input
                label="SMTP Server"
                type="text"
                placeholder="smtp.gmail.com"
                value={form.smtp_server}
                onChange={(e) => setForm({ ...form, smtp_server: e.target.value })}
                required
              />
            </div>
            <Input
              label="SMTP Port"
              type="number"
              placeholder="587"
              value={form.smtp_port}
              onChange={(e) => setForm({ ...form, smtp_port: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="SMTP Username (Sender Email)"
              type="email"
              placeholder="abraham.zena76@gmail.com"
              value={form.smtp_username}
              onChange={(e) => setForm({ ...form, smtp_username: e.target.value })}
              required
            />
            <Input
              label="Recipient Email (TO_EMAIL)"
              type="email"
              placeholder="abraham.zena76@gmail.com"
              value={form.to_email}
              onChange={(e) => setForm({ ...form, to_email: e.target.value })}
              required
            />
          </div>

          <div className="relative">
            <Input
              label="SMTP Password / App Password"
              type={showPassword ? 'text' : 'password'}
              placeholder={
                hasSavedPassword
                  ? `Saved (${maskedPassword}) — leave blank to keep current password`
                  : 'Enter Gmail App Password or SMTP password'
              }
              value={form.smtp_password}
              onChange={(e) => setForm({ ...form, smtp_password: e.target.value })}
              description="For Gmail, create a 16-character App Password under Google Account → Security → 2-Step Verification → App passwords."
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? 'Hide SMTP password' : 'Show SMTP password'}
            >
              <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={16} />
            </button>
          </div>

          <label className="inline-flex items-center space-x-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.use_tls}
              onChange={(e) => setForm({ ...form, use_tls: e.target.checked })}
              className="h-4 w-4 rounded border-border bg-input text-primary focus:ring-ring"
            />
            <span className="text-sm text-foreground">
              Use STARTTLS encryption (recommended for port 587; uncheck for implicit SSL port 465)
            </span>
          </label>

          <div className="pt-2 flex flex-wrap gap-3">
            <Button
              type="submit"
              variant="default"
              loading={isSaving}
              iconName="Save"
              iconPosition="left"
              className="bg-primary hover:bg-primary/90"
            >
              {isSaving ? 'Saving...' : 'Save SMTP Configuration'}
            </Button>
          </div>
        </form>
      </div>

      {/* Test Email Card */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center space-x-2">
          <Icon name="Send" size={18} className="text-accent" />
          <span>Verify SMTP Delivery</span>
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Send a test email using the saved SMTP settings above to verify delivery before going live.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <Input
              label="Test Recipient Email"
              type="email"
              placeholder="abraham.zena76@gmail.com"
              value={testRecipient}
              onChange={(e) => setTestRecipient(e.target.value)}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            loading={isTesting}
            iconName="Send"
            iconPosition="left"
            onClick={handleTestEmail}
          >
            {isTesting ? 'Sending...' : 'Send Test Email'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SmtpPanel;
