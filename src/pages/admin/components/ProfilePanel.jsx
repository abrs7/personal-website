import React, { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { adminGetProfile, adminUpdateProfile, adminUploadImage, showNotice } from '../../../utils/api';

const EMPTY = {
  fullName: '',
  headline: '',
  tagline: '',
  profileImage: '',
  profileImageAlt: '',
};

const ProfilePanel = () => {
  const [form, setForm] = useState(EMPTY);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await adminGetProfile();
        if (!cancelled && data) setForm({ ...EMPTY, ...data });
      } catch (err) {
        if (!cancelled) setError(err?.message || 'Could not load profile.');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Mirror the server limit so an oversized file fails instantly.
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be 5 MB or smaller.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsUploading(true);
    setError('');
    try {
      const result = await adminUploadImage(file);
      update('profileImage', result.url);
      showNotice('Image uploaded. Remember to save.', 'success');
    } catch (err) {
      setError(err?.message || 'Upload failed.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!form.fullName.trim()) {
      setError('Full name is required.');
      return;
    }
    setIsSaving(true);
    setError('');
    try {
      const saved = await adminUpdateProfile({
        fullName: form.fullName.trim(),
        headline: form.headline.trim(),
        tagline: form.tagline.trim(),
        profileImage: form.profileImage.trim(),
        profileImageAlt: form.profileImageAlt.trim(),
      });
      setForm({ ...EMPTY, ...saved });
      showNotice('Profile saved.', 'success');
    } catch (err) {
      setError(err?.message || 'Could not save profile.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-xl p-8 text-center text-muted-foreground">
        Loading profile…
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="bg-card border border-border rounded-xl p-6 sm:p-8 max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="UserCircle" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Profile</h2>
          <p className="text-sm text-muted-foreground">
            Your photo and headline, shown on the About page.
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-3.5 rounded-lg bg-destructive/10 border border-destructive/30 flex items-start gap-2.5">
          <Icon name="AlertCircle" size={18} className="text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Photo */}
      <div className="flex flex-col sm:flex-row gap-6 mb-8">
        <div className="w-32 h-32 rounded-xl overflow-hidden bg-muted border border-border flex items-center justify-center flex-shrink-0">
          {form.profileImage ? (
            <img src={form.profileImage} alt="Current profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-bold text-muted-foreground">
              {(form.fullName || 'A')
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase())
                .join('')}
            </span>
          )}
        </div>

        <div className="flex-1 space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/gif,image/webp"
            onChange={handleFile}
            className="hidden"
            id="profile-photo-input"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="default"
              size="sm"
              iconName="Upload"
              iconPosition="left"
              loading={isUploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {isUploading ? 'Uploading…' : 'Upload photo'}
            </Button>
            {form.profileImage && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                iconName="Trash2"
                iconPosition="left"
                onClick={() => update('profileImage', '')}
              >
                Remove
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            PNG, JPEG, GIF or WebP, up to 5 MB. A square image around 800×800 works best.
          </p>

          <Input
            label="Or paste an image URL"
            type="text"
            value={form.profileImage}
            onChange={(e) => update('profileImage', e.target.value)}
            placeholder="https://res.cloudinary.com/..."
          />
          <p className="text-xs text-muted-foreground">
            Must be an https:// address or an uploaded file.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <Input
          label="Full name"
          type="text"
          value={form.fullName}
          onChange={(e) => update('fullName', e.target.value)}
          required
        />
        <Input
          label="Headline"
          type="text"
          value={form.headline}
          onChange={(e) => update('headline', e.target.value)}
          placeholder="Senior Backend Engineer"
        />
        <Input
          label="Tagline"
          type="text"
          value={form.tagline}
          onChange={(e) => update('tagline', e.target.value)}
          placeholder="Java & Spring Boot · Fintech & Payments"
        />
        <Input
          label="Photo alt text"
          type="text"
          value={form.profileImageAlt}
          onChange={(e) => update('profileImageAlt', e.target.value)}
          placeholder="Abraham Asrat, Senior Backend Engineer"
        />
      </div>

      <div className="mt-8 pt-6 border-t border-border flex justify-end">
        <Button type="submit" variant="default" loading={isSaving} iconName="Save" iconPosition="left" className="bg-cta hover:bg-cta/90 text-white">
          {isSaving ? 'Saving…' : 'Save profile'}
        </Button>
      </div>
    </form>
  );
};

export default ProfilePanel;
