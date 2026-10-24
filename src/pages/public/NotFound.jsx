import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="container-main" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
      <div style={{
        maxWidth: '480px',
        margin: '0 auto',
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--borders)',
        borderRadius: 'var(--radius-md)',
        padding: '3rem 2rem',
        boxShadow: 'var(--shadow-xs)'
      }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: 'var(--subtle-surface)',
          color: 'var(--muted-text)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <FileQuestion size={28} />
        </div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Page Not Found (404)</h2>
        <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem', marginBottom: '2rem' }}>
          The municipal record or page address you requested does not exist or may have been relocated.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/" className="btn btn-sm">
            <Home size={14} /> Back to Homepage
          </Link>
          <Link to="/contact" className="btn btn-secondary btn-sm">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
