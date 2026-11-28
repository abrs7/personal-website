// API configuration and utilities
// Empty default = same-origin requests. Every route below already carries its
// own '/api/...' prefix, which Caddy reverse-proxies to the FastAPI process, so
// no host needs to be baked into the bundle. An absolute http:// default would
// be blocked as mixed content once the site is served over HTTPS.
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const ADMIN_TOKEN_KEY = 'portfolio_admin_token';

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

const parseApiResponse = async (response) => {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 422 && data?.errors) {
      const errorMessages = data.errors
        .map((err) => `${err.field}: ${err.message}`)
        .join(', ');
      throw new Error(errorMessages || data.detail || 'Validation error');
    }
    const err = new Error(data?.detail || `Request failed (${response.status})`);
    err.status = response.status;
    throw err;
  }

  return data;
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
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cleanedData),
  });

  return parseApiResponse(response);
};

/**
 * Public portfolio data (used by About & Experience pages with static fallback)
 */
export const fetchPortfolioData = async () => {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 3500);
  try {
    const response = await fetch(`${API_BASE_URL}/api/portfolio`, {
      method: 'GET',
      signal: controller.signal,
    });
    return await parseApiResponse(response);
  } finally {
    window.clearTimeout(timeoutId);
  }
};

// ---------------------------------------------------------------------------
// Admin Authentication & CRUD API Helpers
// ---------------------------------------------------------------------------
export const getAdminToken = () => {
  try {
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setAdminToken = (token) => {
  try {
    if (token) {
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
};

export const adminLogin = async (username, password) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await parseApiResponse(response);
  if (data?.token) {
    setAdminToken(data.token);
  }
  return data;
};

export const adminLogout = () => {
  setAdminToken('');
};

const adminFetch = async (path, options = {}) => {
  const token = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    setAdminToken('');
  }
  return parseApiResponse(response);
};

export const adminVerifySession = () => adminFetch('/api/auth/me', { method: 'GET' });

// Work Experience CRUD
export const adminCreateExperience = (payload) =>
  adminFetch('/api/admin/work-experience', { method: 'POST', body: JSON.stringify(payload) });

export const adminUpdateExperience = (id, payload) =>
  adminFetch(`/api/admin/work-experience/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const adminDeleteExperience = (id) =>
  adminFetch(`/api/admin/work-experience/${id}`, { method: 'DELETE' });

// Education / Schools CRUD
export const adminCreateEducation = (payload) =>
  adminFetch('/api/admin/education', { method: 'POST', body: JSON.stringify(payload) });

export const adminUpdateEducation = (id, payload) =>
  adminFetch(`/api/admin/education/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const adminDeleteEducation = (id) =>
  adminFetch(`/api/admin/education/${id}`, { method: 'DELETE' });

// Certificates CRUD
export const adminCreateCertificate = (payload) =>
  adminFetch('/api/admin/certificates', { method: 'POST', body: JSON.stringify(payload) });

export const adminUpdateCertificate = (id, payload) =>
  adminFetch(`/api/admin/certificates/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const adminDeleteCertificate = (id) =>
  adminFetch(`/api/admin/certificates/${id}`, { method: 'DELETE' });

// Recommendations CRUD
export const adminCreateRecommendation = (payload) =>
  adminFetch('/api/admin/recommendations', { method: 'POST', body: JSON.stringify(payload) });

export const adminUpdateRecommendation = (id, payload) =>
  adminFetch(`/api/admin/recommendations/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const adminDeleteRecommendation = (id) =>
  adminFetch(`/api/admin/recommendations/${id}`, { method: 'DELETE' });

// Projects CRUD
export const adminListProjects = () => adminFetch('/api/admin/projects', { method: 'GET' });

export const adminCreateProject = (payload) =>
  adminFetch('/api/admin/projects', { method: 'POST', body: JSON.stringify(payload) });

export const adminUpdateProject = (id, payload) =>
  adminFetch(`/api/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const adminDeleteProject = (id) =>
  adminFetch(`/api/admin/projects/${id}`, { method: 'DELETE' });

// Site profile (name, headline, photo)
export const adminGetProfile = () => adminFetch('/api/admin/profile', { method: 'GET' });

export const adminUpdateProfile = (payload) =>
  adminFetch('/api/admin/profile', { method: 'PUT', body: JSON.stringify(payload) });

/**
 * Upload an image and get back a served URL. Uses FormData, so the JSON
 * Content-Type that adminFetch sets must not be applied here.
 */
export const adminUploadImage = async (file) => {
  const token = getAdminToken();
  const form = new FormData();
  form.append('file', file);

  const response = await fetch(`${API_BASE_URL}/api/admin/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });

  if (response.status === 401) setAdminToken('');
  return parseApiResponse(response);
};

// SMTP Settings
export const adminGetSmtpConfig = () => adminFetch('/api/admin/smtp', { method: 'GET' });

export const adminUpdateSmtpConfig = (payload) =>
  adminFetch('/api/admin/smtp', { method: 'PUT', body: JSON.stringify(payload) });

export const adminSendTestEmail = (recipient) =>
  adminFetch('/api/admin/smtp/test', {
    method: 'POST',
    body: JSON.stringify({ recipient: recipient || null }),
  });

export { API_BASE_URL, showNotice };
