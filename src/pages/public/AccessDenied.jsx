import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const AccessDenied = ({ _requiredRoles = [], currentRole = 'citizen' }) => {
  return (
    <div className="container-main" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <div style={{
        maxWidth: '540px',
        margin: '0 auto',
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--borders)',
        borderRadius: 'var(--radius-md)',
        padding: '2.5rem',
        boxShadow: 'var(--shadow-sm)',
        color: 'var(--text-primary)'
      }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: 'var(--status-rejected-bg)',
          color: 'var(--status-rejected)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <ShieldAlert size={28} />
        </div>

        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>Access Restricted</h2>
        <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Your current demo role (<strong>{currentRole}</strong>) does not have authorization to view this municipal administrative module.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/" className="btn btn-secondary btn-sm">
            <ArrowLeft size={14} /> Return to Home
          </Link>
          <Link to={currentRole === 'admin' ? '/admin/dashboard' : '/dashboard'} className="btn btn-sm">
            My Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;
