import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { adminLogin, API_BASE_URL } from '../../../utils/api';

const AdminLogin = ({ onSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      const data = await adminLogin(username.trim(), password);
      onSuccess(data);
    } catch (err) {
      if (err?.message?.includes('Failed to fetch')) {
        setError(`Cannot reach FastAPI backend at ${API_BASE_URL}. Make sure the backend server is running.`);
      } else {
        setError(err?.message || 'Invalid credentials.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-brand-strong">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 mb-4">
              <Icon name="ShieldCheck" size={28} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-1">
              Portfolio Admin Portal
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in with your backend admin credentials to manage content &amp; SMTP settings.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 rounded-lg bg-destructive/10 border border-destructive/30 flex items-start space-x-2.5">
              <Icon name="AlertCircle" size={18} className="text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Username"
              type="text"
              name="username"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-brand"
              >
                <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={16} />
              </button>
            </div>

            <Button
              type="submit"
              variant="default"
              size="lg"
              fullWidth
              loading={isLoading}
              iconName="Lock"
              iconPosition="left"
              className="bg-cta hover:bg-cta/90 text-white"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span className="truncate max-w-[220px]" title={API_BASE_URL}>
              API: {API_BASE_URL}
            </span>
            <Link
              to="/"
              className="inline-flex items-center space-x-1 text-primary hover:underline"
            >
              <Icon name="ArrowLeft" size={14} />
              <span>Back to site</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
