import React, { useEffect } from 'react';
import { X, Command, Navigation, Zap } from 'lucide-react';

const SHORTCUT_GROUPS = [
  {
    category: 'Global Navigation',
    shortcuts: [
      { keys: ['Alt', '1'], description: 'Jump to Primary Dashboard' },
      { keys: ['Alt', '2'], description: 'Open Public Issue Board' },
      { keys: ['Alt', '3'], description: 'Open Schematic City Map' },
      { keys: ['Alt', '4'], description: 'View Complaints Registry' },
      { keys: ['Alt', '5'], description: 'Open Notification Center' },
      { keys: ['Alt', 'R'], description: 'Report New Civic Grievance' }
    ]
  },
  {
    category: 'Quick Actions & Preferences',
    shortcuts: [
      { keys: ['Ctrl', 'K'], description: 'Open Global Command & Search Palette' },
      { keys: ['Alt', 'D'], description: 'Toggle Compact Grid Density' },
      { keys: ['Alt', 'E'], description: 'Trigger Complaints CSV Export' },
      { keys: ['?'], description: 'Show / Hide Keyboard Shortcuts Modal' },
      { keys: ['Esc'], description: 'Dismiss Dialogs & Overlays' }
    ]
  }
];

const KeyboardShortcutsModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(10, 10, 14, 0.75)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '560px',
          maxHeight: '85vh',
          overflowY: 'auto',
          backgroundColor: '#1E1E26',
          border: '1px solid #2E2E3A',
          borderRadius: '16px',
          padding: '1.75rem',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid #2E2E3A' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor: 'rgba(236, 161, 166, 0.15)',
              color: '#ECA1A6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Command size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#E4E4EB' }}>
                Keyboard Shortcuts
              </h3>
              <p style={{ margin: 0, fontSize: '0.75rem', color: '#8E8E9A' }}>
                Navigate and execute actions rapidly across CivicPulse
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn btn-ghost"
            style={{ padding: '6px', color: '#8E8E9A', borderRadius: '8px' }}
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {SHORTCUT_GROUPS.map((group, idx) => (
            <div key={idx}>
              <div style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#8E8E9A',
                marginBottom: '0.75rem'
              }}>
                {group.category}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {group.shortcuts.map((sc, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.6rem 0.8rem',
                      backgroundColor: '#141419',
                      borderRadius: '8px',
                      border: '1px solid #2A2A36'
                    }}
                  >
                    <span style={{ fontSize: '0.85rem', color: '#C8C8D4' }}>
                      {sc.description}
                    </span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {sc.keys.map((k, kIdx) => (
                        <kbd
                          key={kIdx}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minWidth: '24px',
                            padding: '2px 6px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            fontFamily: 'monospace',
                            color: '#ECA1A6',
                            backgroundColor: '#262633',
                            border: '1px solid #38384A',
                            borderRadius: '4px'
                          }}
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid #2E2E3A', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem', padding: '6px 16px' }}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcutsModal;
