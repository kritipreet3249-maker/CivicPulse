import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer style={{
      backgroundColor: '#101015',
      borderTop: '1px solid #23232D',
      marginTop: 'auto',
      padding: '3rem 0 2rem 0',
      color: '#8E8E9A'
    }}>
      <div className="container-main">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}>
          {/* Col 1: Brand & Mission */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--primary-ink)',
                color: '#FFFFFF'
              }}>
                <Landmark size={16} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1.15rem' }}>
                Civic<span style={{ fontWeight: 400, color: 'var(--secondary-text)' }}>Pulse</span>
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--secondary-text)', lineHeight: 1.6 }}>
              {t('Centralized municipal complaint tracking and citizen grievance resolution framework designed for civic transparency and operational accountability.')}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {t('Platform Navigation')}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <li><Link to="/" style={{ color: 'var(--secondary-text)' }}>{t('Home Portal')}</Link></li>
              <li><Link to="/report" style={{ color: 'var(--secondary-text)' }}>{t('Report an Issue')}</Link></li>
              <li><Link to="/complaints" style={{ color: 'var(--secondary-text)' }}>{t('Track Complaints')}</Link></li>
              <li><Link to="/roadmap" style={{ color: 'var(--secondary-text)' }}>React Development Roadmap</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--secondary-text)' }}>{t('Contact & Support')}</Link></li>
              <li><Link to="/login" style={{ color: 'var(--secondary-text)' }}>{t('Demo Login / Role Switcher')}</Link></li>
            </ul>
          </div>

          {/* Col 3: Municipal Departments */}
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {t('Municipal Coverage')}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--secondary-text)' }}>
              <li>{t('Public Works & Roads')}</li>
              <li>{t('Sanitation & Solid Waste')}</li>
              <li>{t('Electrical & Street Lighting')}</li>
              <li>{t('Water Supply & Pressure')}</li>
              <li>{t('Drainage & Stormwater')}</li>
            </ul>
          </div>

          {/* Col 4: Demo Disclaimer & Technical Notice */}
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldAlert size={14} color="var(--status-review)" /> {t('Demo Disclaimer')}
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--muted-text)', lineHeight: 1.55 }}>
              {t('CivicPulse is an architectural frontend demonstration running exclusively in the browser using')} <code>localStorage</code>{t('. It does not connect to live government databases, emergency lines, or actual municipal field dispatches.')}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--borders)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: 'var(--muted-text)'
        }}>
          <div>
            &copy; {new Date().getFullYear()} {t('CivicPulse Municipal Portal. Demo Edition.')}
          </div>
          <div>
            {t('Designed with slate enterprise aesthetic')} &bull; {t('Fully client-side React 19 architecture')}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
