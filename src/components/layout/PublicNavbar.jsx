import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Landmark, Menu, X, User } from 'lucide-react';
import LanguageSelector from '../common/LanguageSelector';
import { useLanguage } from '../../context/LanguageContext';

const PublicNavbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 800,
        backgroundColor: '#101015',
        borderBottom: '1px solid #23232D',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 2rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1380px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: '#ECA1A6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#141419'
            }}
          >
            <Landmark size={18} strokeWidth={2.2} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
            <span style={{ fontWeight: 700, color: '#FFFFFF' }}>Civic</span>
            <span style={{ fontWeight: 400, color: '#8E8E9A' }}>Pulse</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link
            to="/"
            style={{
              fontSize: '0.88rem',
              fontWeight: 500,
              color: location.pathname === '/' ? '#ECA1A6' : '#8E8E9A',
              textDecoration: 'none',
              transition: 'color 0.15s ease'
            }}
          >
            {t('Home')}
          </Link>
          <Link
            to="/#how-it-works"
            style={{
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#8E8E9A',
              textDecoration: 'none',
              transition: 'color 0.15s ease'
            }}
          >
            {t('How It Works')}
          </Link>
          <Link
            to="/#categories"
            style={{
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#8E8E9A',
              textDecoration: 'none',
              transition: 'color 0.15s ease'
            }}
          >
            {t('Categories')}
          </Link>
          <Link
            to="/roadmap"
            style={{
              fontSize: '0.88rem',
              fontWeight: 500,
              color: location.pathname === '/roadmap' ? '#ECA1A6' : '#8E8E9A',
              textDecoration: 'none',
              transition: 'color 0.15s ease'
            }}
          >
            React Roadmap
          </Link>
          <Link
            to="/contact"
            style={{
              fontSize: '0.88rem',
              fontWeight: 500,
              color: location.pathname === '/contact' ? '#ECA1A6' : '#8E8E9A',
              textDecoration: 'none',
              transition: 'color 0.15s ease'
            }}
          >
            {t('Contact & Support')}
          </Link>
        </nav>

        {/* Right CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <LanguageSelector className="hide-mobile" />
          <Link
            to="/login"
            style={{
              padding: '0.5rem 1rem',
              color: '#F0F0F5',
              border: '1px solid #3A3A46',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.85rem',
              textDecoration: 'none'
            }}
          >
            {t('Login')}
          </Link>
          <Link
            to="/register"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.5rem 1.15rem',
              backgroundColor: '#ECA1A6',
              color: '#141419',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.85rem',
              textDecoration: 'none'
            }}
          >
            <User size={14} />
            <span>{t('Sign up')}</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="hide-desktop"
          style={{
            background: 'none',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer',
            padding: '6px'
          }}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '68px',
            left: 0,
            right: 0,
            backgroundColor: '#101015',
            borderBottom: '1px solid #23232D',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            zIndex: 850
          }}
        >
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '0.95rem' }}
          >
            {t('Home')}
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: '#8E8E9A', textDecoration: 'none', fontSize: '0.95rem' }}
          >
            {t('Contact & Support')}
          </Link>
          <Link
            to="/#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: '#8E8E9A', textDecoration: 'none', fontSize: '0.95rem' }}
          >
            {t('How It Works')}
          </Link>
          <Link
            to="/#categories"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: '#8E8E9A', textDecoration: 'none', fontSize: '0.95rem' }}
          >
            {t('Categories')}
          </Link>
          <Link
            to="/roadmap"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: location.pathname === '/roadmap' ? '#ECA1A6' : '#8E8E9A',
              textDecoration: 'none',
              fontSize: '0.95rem'
            }}
          >
            React Roadmap
          </Link>
          <LanguageSelector style={{ width: '100%', borderRadius: '8px' }} />
          <Link
            to="/login"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '0.65rem',
              textAlign: 'center',
              color: '#F0F0F5',
              border: '1px solid #3A3A46',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none'
            }}
          >
            {t('Login')}
          </Link>
          <Link
            to="/login"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '0.65rem',
              textAlign: 'center',
              backgroundColor: '#ECA1A6',
              color: '#141419',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none'
            }}
          >
            {t('Sign up')}
          </Link>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
