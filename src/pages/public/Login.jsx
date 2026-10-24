import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Landmark, User, Shield, AlertCircle, ShieldAlert, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const Login = () => {
  const { loginAsDemoUser, loginWithCredentials } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const redirectAfterLogin = (role) => {
    const from = location.state?.from?.pathname;
    if (from && from !== '/login') {
      navigate(from, { replace: true });
      return;
    }
    if (role === 'admin') navigate('/admin/dashboard', { replace: true });
    else navigate('/dashboard', { replace: true });
  };

  const handleQuickLogin = (role) => {
    const loggedUser = loginAsDemoUser(role);
    if (loggedUser) {
      redirectAfterLogin(loggedUser.role);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    const res = loginWithCredentials(email, password);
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
            {t('Select a verified municipal demo persona or enter demo credentials')}
          </p>
        </div>

        {/* 1. Fast Role Selection Section */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: 'var(--muted-text)',
            marginBottom: '1rem'
          }}>
            {t('Instant Demo Persona Switcher')}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Citizen Persona */}
            <button
              type="button"
              onClick={() => handleQuickLogin('citizen')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.85rem 1rem',
                backgroundColor: '#16161D',
                border: '1px solid #2E2E3A',
                borderRadius: '12px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(236, 161, 166, 0.15)',
                  border: '1px solid rgba(236, 161, 166, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ECA1A6'
                }}>
                  <User size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#FFFFFF' }}>
                    {t('Citizen User')} (USR-101)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#8E8E9A' }}>
                    citizen@civicpulse.org &bull; {t('Report & track grievances')}
                  </div>
                </div>
              </div>
              <ArrowRight size={16} color="#8E8E9A" />
            </button>

            {/* Municipal Administrator Persona */}
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.85rem 1rem',
                backgroundColor: '#16161D',
                border: '1px solid #2E2E3A',
                borderRadius: '12px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(236, 161, 166, 0.15)',
                  border: '1px solid rgba(236, 161, 166, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ECA1A6'
                }}>
                  <Shield size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#FFFFFF' }}>
                    {t('Municipal Administrator')} (USR-201)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#8E8E9A' }}>
                    admin@civicpulse.org &bull; {t('City-wide complaint triage and assignment')}
                  </div>
                </div>
              </div>
              <ArrowRight size={16} color="#8E8E9A" />
            </button>

          </div>
        </div>

        {/* 2. Custom Login Form */}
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
            <span>{t('Or Sign In with Email')}</span>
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
              <label className="form-label">{t('Email Address')}</label>
              <input
                type="email"
                className="form-input"
                placeholder={t('e.g., citizen@civicpulse.org')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">
                <span>{t('Demo Password')}</span>
                <span className="form-hint">{t('Any non-empty password')}</span>
              </label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }}>
              {t('Sign In to Portal')}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', color: 'var(--secondary-text)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
          {t('New to CivicPulse?')}{' '}
          <Link to="/register" style={{ color: '#ECA1A6', fontWeight: 600, textDecoration: 'none' }}>{t('Create an account')}</Link>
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
