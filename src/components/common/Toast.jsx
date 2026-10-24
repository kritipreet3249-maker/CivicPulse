import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  const getToastConfig = () => {
    switch (type) {
      case 'error':
        return {
          icon: AlertCircle,
          borderColor: 'var(--status-rejected)',
          color: 'var(--status-rejected)'
        };
      case 'info':
        return {
          icon: Info,
          borderColor: 'var(--primary-ink)',
          color: 'var(--primary-ink)'
        };
      case 'success':
      default:
        return {
          icon: CheckCircle2,
          borderColor: 'var(--status-resolved)',
          color: 'var(--status-resolved)'
        };
    }
  };

  const { icon: Icon, borderColor, color } = getToastConfig();

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1100,
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--borders)',
        borderLeft: `4px solid ${borderColor}`,
        borderRadius: 'var(--radius-sm)',
        boxShadow: 'var(--shadow-md)',
        padding: '0.85rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        maxWidth: '420px',
        fontSize: '0.875rem'
      }}
      role="alert"
    >
      <Icon size={18} color={color} style={{ flexShrink: 0 }} />
      <span style={{ color: 'var(--primary-ink)', flex: 1 }}>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-text)', padding: '2px' }}
          aria-label="Dismiss notification"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default Toast;
