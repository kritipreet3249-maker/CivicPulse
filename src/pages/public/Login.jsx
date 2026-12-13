import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Landmark, AlertCircle, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { DEMO_USERS } from '../../constants/appConstants';

const Login = () => {
  const { user, loginWithCredentials, logout } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('citizen');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const redirectAfterLogin = (role) => {
    const from = location.state?.from?.pathname;
    if (from && from !== '/login' && (from !== '/report' || role === 'citizen')) {
      navigate(from, { replace: true });
      return;
    }
    if (role === 'admin') navigate('/admin/dashboard', { replace: true });
    else navigate('/dashboard', { replace: true });
  };

  const handleDemoLogin = (demoUser) => {
    setError('');
    const result = loginWithCredentials(demoUser.email, 'demo', demoUser.role);
    if (result.success) {
      redirectAfterLogin(result.user.role);
    } else {
      setError(result.error || 'Authentication failed.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    const res = loginWithCredentials(email, password, role);
    if (res.success) {
      redirectAfterLogin(res.user.role);
    } else {
      setError(res.error || 'Authentication failed.');
    }
  };

  return (
    <div className="container-main" style={{ padding: '4rem 1rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '520px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: '#ECA1A6',
            color: '#101015',
            marginBottom: '1rem'
          }}>
            <Landmark size={24} strokeWidth={2.4} />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem', color: '#FFFFFF' }}>{t('CivicPulse Demo Sign-In')}</h2>
          <p style={{ color: '#8E8E9A', fontSize: '0.9rem' }}>
            {t('Sign in with the email and account type you used to register.')}
          </p>
        </div>

        {user && (
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <p style={{ marginBottom: '0.75rem' }}>
              You are signed in as <strong>{user.name}</strong> ({user.role}). Log out before signing in to another account.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => logout()}
            >
              {t('Log out')}
            </button>
          </div>
        )}

        {/* Sign In Form */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: 'var(--secondary-text)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span>{t('Sign In with Email')}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)' }}>{t('Demo Mode Active')}</span>
          </div>

          {error && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.65rem 0.85rem',
              backgroundColor: 'var(--status-rejected-bg)',
              color: 'var(--status-rejected)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8125rem',
              marginBottom: '1rem'
            }}>
              <AlertCircle size={16} />
              <span>{t(error)}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="login-role">{t('I am a')}</label>
              <select
                id="login-role"
                className="form-select"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="citizen">{t('Citizen')}</option>
                <option value="admin">{t('Admin')}</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-email">{t('Email Address')}</label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder={t('e.g., citizen@civicpulse.org')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={!!user}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" htmlFor="login-password">
                <span>{t('Demo Password')}</span>
                <span className="form-hint">{t('Any non-empty password')}</span>
              </label>
              <input
                id="login-password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!!user}
                required
              />
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }} disabled={!!user}>
              {t('Sign In to Portal')}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <p style={{ margin: '0 0 1rem', color: 'var(--secondary-text)', fontSize: '0.9rem' }}>
            {t('Or sign in instantly with a demo account')}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {DEMO_USERS.map((demoUser) => (
              <button
                key={demoUser.id}
                type="button"
                className="btn btn-secondary"
                onClick={() => handleDemoLogin(demoUser)}
                disabled={!!user}
              >
                {t('Continue as')} {t(demoUser.role === 'admin' ? 'Admin' : 'Citizen')}
              </button>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', color: 'var(--secondary-text)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
          {t('New to CivicPulse?')}{' '}
          <Link to="/register" state={location.state} style={{ color: '#ECA1A6', fontWeight: 600, textDecoration: 'none' }}>{t('Create an account')}</Link>
        </p>

        {/* 3. Security Limitation Notice */}
        <div style={{
          padding: '1rem',
          backgroundColor: 'var(--subtle-surface)',
          border: '1px solid var(--borders)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.75rem',
          color: 'var(--secondary-text)',
          lineHeight: 1.5
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, color: 'var(--primary-ink)', marginBottom: '0.25rem' }}>
            <ShieldAlert size={14} color="var(--status-review)" />
            {t('Security & Architecture Notice')}
          </div>
          {t('Client-side role checks and local storage sessions are implemented strictly for front-end interface simulation. Because no backend server or cryptographic JWT authentication exists in this demo, credentials and permissions are simulated in browser memory.')}
        </div>

      </div>
    </div>
  );
};

export default Login;
