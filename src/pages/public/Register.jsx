import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AlertCircle, Landmark, UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { DEMO_USERS } from '../../constants/appConstants';

const Register = () => {
  const { user, logout, registerUser, loginWithCredentials } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('citizen');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const redirectAfterLogin = (accountRole) => {
    const from = location.state?.from?.pathname;
    if (from && from !== '/login' && from !== '/register'
      && (from !== '/report' || accountRole === 'citizen')) {
      navigate(from, { replace: true });
      return;
    }
    navigate(accountRole === 'admin' ? '/admin/dashboard' : '/dashboard', { replace: true });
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

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Choose a password with at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    const result = registerUser({ name, email, phone, role });
    if (result.success) {
      const from = location.state?.from?.pathname;
      navigate(from && from !== '/login' && from !== '/register'
        && (from !== '/report' || role === 'citizen')
        ? from
        : role === 'admin' ? '/admin/dashboard' : '/dashboard', { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="container-main" style={{ padding: '4rem 1rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '520px' }}>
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
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem', color: '#FFFFFF' }}>{t('Create your account')}</h2>
          <p style={{ color: '#8E8E9A', fontSize: '0.9rem' }}>
            {t('Join CivicPulse to report issues and track city responses.')}
          </p>
        </div>

        {user && (
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <p style={{ marginBottom: '0.75rem' }}>
              You are signed in as <strong>{user.name}</strong> ({user.role}). Log out before creating another account.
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

        <div className="card">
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
              <label className="form-label" htmlFor="register-role">{t('I am a')}</label>
              <select
                id="register-role"
                className="form-select"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="citizen">{t('Citizen')}</option>
                <option value="admin">{t('Admin')}</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-name">{t('Full name')}</label>
              <input
                id="register-name"
                type="text"
                className="form-input"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={!!user}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-email">{t('Email address')}</label>
              <input
                id="register-email"
                type="email"
                className="form-input"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={!!user}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-phone">{t('Phone number')}</label>
              <input
                id="register-phone"
                type="tel"
                className="form-input"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                disabled={!!user}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-password">{t('Password')}</label>
              <input
                id="register-password"
                type="password"
                className="form-input"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={!!user}
                minLength={8}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" htmlFor="register-confirm-password">{t('Confirm password')}</label>
              <input
                id="register-confirm-password"
                type="password"
                className="form-input"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                disabled={!!user}
                minLength={8}
                required
              />
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }} disabled={!!user}>
              <UserPlus size={17} /> {t('Create account')}
            </button>
          </form>

          <p style={{ color: 'var(--muted-text)', fontSize: '0.75rem', lineHeight: 1.5, margin: '1rem 0 0' }}>
            {t('Demo mode: your profile is saved in this browser. Passwords are not stored; use a backend before collecting real credentials.')}
          </p>
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
          <p style={{ margin: '0 0 1rem', color: 'var(--secondary-text)', fontSize: '0.9rem' }}>
            {t('Already registered? Try a demo account')}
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

        <p style={{ textAlign: 'center', color: 'var(--secondary-text)', fontSize: '0.875rem', marginTop: '1.5rem' }}>
          {t('Already have an account?')}{' '}
          <Link to="/login" state={location.state} style={{ color: '#ECA1A6', fontWeight: 600, textDecoration: 'none' }}>{t('Login')}</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;