import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AccessDenied = ({ _requiredRoles = [], currentRole = 'citizen' }) => {
  const { demoUsers, loginAsDemoUser } = useAuth();

  return (
    <div className="container-main" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <div style={{
        maxWidth: '540px',
        margin: '0 auto',
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--borders)',
        borderRadius: 'var(--radius-md)',
        padding: '2.5rem',
        boxShadow: 'var(--shadow-sm)'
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

        <div style={{
          backgroundColor: 'var(--subtle-surface)',
          border: '1px solid var(--borders)',
          borderRadius: 'var(--radius-sm)',
          padding: '1rem',
          marginBottom: '1.5rem',
          textAlign: 'left',
          fontSize: '0.8125rem'
        }}>
          <div style={{ fontWeight: 600, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <UserCheck size={14} /> Quick Persona Switch for Demo Testing:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {demoUsers.map(du => (
              <button
                key={du.id}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => loginAsDemoUser(du.role)}
              >
                Switch to {du.name} ({du.role})
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/" className="btn btn-secondary btn-sm">
            <ArrowLeft size={14} /> Return to Home
          </Link>
          <Link to="/dashboard" className="btn btn-sm">
            My Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;
