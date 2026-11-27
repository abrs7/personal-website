// API configuration and utilities
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const showNotice = (message, type = 'info') => {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('portfolio-toast-notice');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'portfolio-toast-notice';
  toast.setAttribute('role', 'status');
  toast.style.cssText = [
    'position:fixed',
    'bottom:24px',
    'right:24px',
    'z-index:9999',
    'max-width:380px',
    'padding:12px 16px',
    'border-radius:10px',
    'font-size:14px',
    'font-family:Inter,system-ui,sans-serif',
    'box-shadow:0 10px 25px rgba(0,0,0,0.35)',
    type === 'error'
      ? 'background:#1E293B;color:#FCA5A5;border:1px solid rgba(239,68,68,0.45);'
      : 'background:#1E293B;color:#86EFAC;border:1px solid rgba(34,197,94,0.45);',
  ].join(';');
  toast.textContent = message;
  document.body.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 4500);
};

const triggerBlobDownload = (blob, filename = 'Abraham_Asrat_Resume.pdf') => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

/**
 * Download resume from static public/resume.pdf (GitHub Pages) or the backend API
 */
export const downloadResume = async () => {
  // 1. Try static resume.pdf bundled in public/
  try {
    const staticUrl = `${import.meta.env.BASE_URL}resume.pdf`;
    const staticRes = await fetch(staticUrl, { method: 'GET' });
    const contentType = staticRes.headers.get('content-type') || '';
    if (staticRes.ok && contentType.includes('pdf')) {
      const blob = await staticRes.blob();
      triggerBlobDownload(blob);
      showNotice('Resume download started.', 'success');
      return { success: true };
    }
  } catch {
    // Fall through to backend API
  }

  // 2. Fall back to backend API
  try {
    const response = await fetch(`${API_BASE_URL}/api/resume/download`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Resume PDF is not uploaded yet.');
    }

    const blob = await response.blob();
    triggerBlobDownload(blob);
    showNotice('Resume download started.', 'success');
    return { success: true };
  } catch (error) {
    console.error('Error downloading resume:', error);
    showNotice(
      'Resume file is not available right now. Please add public/resume.pdf or contact me directly.',
      'error'
    );
    return { success: false, error: error.message };
  }
};

/**
 * Send contact form email via API
 */
export const sendContactEmail = async (formData) => {
  try {
    const cleanedData = {
      name: formData.name?.trim() || '',
      email: formData.email?.trim() || '',
      company: formData.company?.trim() || null,
      projectType: formData.projectType || '',
      budget: formData.budget || null,
      timeline: formData.timeline || null,
      message: formData.message?.trim() || '',
    };

    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cleanedData),
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 422 && data.errors) {
        const errorMessages = data.errors
          .map((err) => `${err.field}: ${err.message}`)
          .join(', ');
        throw new Error(errorMessages || data.detail || 'Validation error');
      }
      throw new Error(data.detail || 'Failed to send email');
    }

    return data;
  } catch (error) {
    console.error('Error sending contact email:', error);
    throw error;
  }
};

export { API_BASE_URL };
