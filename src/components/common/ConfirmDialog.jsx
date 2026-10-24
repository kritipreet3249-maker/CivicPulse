import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

const ConfirmDialog = ({
  isOpen,
  title = 'Confirm Action',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDanger = false,
  requiresInput = false,
  inputLabel = 'Reason / Note',
  inputPlaceholder = 'Enter details here...',
  onConfirm,
  onCancel
}) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (requiresInput && !inputValue.trim()) {
      setError('This field is required.');
      return;
    }
    onConfirm(inputValue);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className="modal-content animate-fade-up">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isDanger && <AlertTriangle size={20} color="var(--status-rejected)" />}
            <h3 id="dialog-title" style={{ margin: 0, fontSize: '1.15rem' }}>{title}</h3>
          </div>
          <button
            onClick={onCancel}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-text)', padding: '4px' }}
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--secondary-text)' }}>
          {message}
        </p>

        {requiresInput && (
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">{inputLabel} *</label>
            <textarea
              className={`form-textarea ${error ? 'is-error' : ''}`}
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (error) setError('');
              }}
              placeholder={inputPlaceholder}
              rows={3}
              autoFocus
            />
            {error && <span className="form-error-text">{error}</span>}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${isDanger ? 'btn-danger' : ''}`}
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
