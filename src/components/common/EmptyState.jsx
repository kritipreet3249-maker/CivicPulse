import React from 'react';
import { Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No Records Found',
  description = 'There are no items to display at this time.',
  actionLabel = null,
  actionTo = null,
  onAction = null
}) => {
  const { t } = useLanguage();

  return (
    <div style={{
      textAlign: 'center',
      padding: '3rem 1.5rem',
      backgroundColor: 'var(--card-surface)',
      borderRadius: 'var(--radius-md)',
      border: '1px dashed var(--borders)'
    }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        backgroundColor: 'var(--subtle-surface)',
        color: 'var(--muted-text)',
        marginBottom: '1rem'
      }}>
        <Icon size={24} aria-hidden="true" />
      </div>
      <h4 style={{ marginBottom: '0.35rem', color: 'var(--primary-ink)' }}>{t(title)}</h4>
      <p style={{ maxWidth: '420px', margin: '0 auto 1.5rem auto', fontSize: '0.875rem' }}>
        {t(description)}
      </p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-sm">
          {t(actionLabel)}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button type="button" onClick={onAction} className="btn btn-sm">
          {t(actionLabel)}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
