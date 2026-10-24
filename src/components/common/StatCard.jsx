import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const StatCard = ({
  title,
  count,
  icon: Icon,
  description,
  trend = null,
  highlightColor = null
}) => {
  const { t } = useLanguage();
  const accent = highlightColor || 'var(--brand-primary)';

  return (
    <div
      className="stat-card"
      style={{
        borderTop: `3px solid ${accent}`
      }}
    >
      <div className="stat-card-header">
        <span className="stat-card-label" style={{ fontWeight: 600, letterSpacing: '-0.01em' }}>
          {t(title)}
        </span>
        {Icon && (
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: `${accent}15`,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `1px solid ${accent}30`
          }}>
            <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="stat-card-number" style={{ fontSize: '2.1rem', margin: '0.2rem 0' }}>
        {count}
      </div>

      {description && (
        <small style={{ color: 'var(--muted-text)', fontSize: '0.78rem', lineHeight: 1.4 }}>
          {t(description)}
        </small>
      )}

      {trend && (
        <div style={{
          marginTop: '0.4rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: trend.isPositive ? 'var(--status-resolved)' : 'var(--muted-text)'
        }}>
          <span>{trend.isPositive ? '↑' : '↓'}</span>
          <span>{t(trend.text)}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
