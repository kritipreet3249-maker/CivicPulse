import React, { useState } from 'react';
import {
  User,
  Bell,
  RotateCcw
} from 'lucide-react';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Toast from '../../components/common/Toast';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { resetAllData } = useComplaints();

  const [displayName, setDisplayName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!displayName.trim()) return;

    updateProfile({
      name: displayName.trim(),
      phone: phone.trim()
    });

    setToastMessage('Profile details updated successfully.');
    setToastType('success');
  };

  const handleResetDataConfirm = () => {
    resetAllData();
    setConfirmResetOpen(false);
    setToastMessage('Demo database reset to original initial seed state.');
    setToastType('info');
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Profile & Account Preferences</h1>
          <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem' }}>
            Manage your display information, notifications, and application storage settings.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {/* Identity & Display Information */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} /> User Identity & Contact
              </h3>
              <span className="nav-role-badge">{user?.role}</span>
            </div>

            <form onSubmit={handleSaveProfile}>
              <div className="form-group">
                <label className="form-label">Full Display Name *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address (Read-only)</label>
                <input
                  type="email"
                  disabled
                  className="form-input"
                  value={user?.email || ''}
                  style={{ backgroundColor: 'var(--subtle-surface)', color: 'var(--secondary-text)' }}
                />
                <span className="form-hint">Email serves as your unique demo account identifier.</span>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {user?.department && (
                <div className="form-group">
                  <label className="form-label">Municipal Department</label>
                  <input
                    type="text"
                    disabled
                    className="form-input"
                    value={user.department}
                    style={{ backgroundColor: 'var(--subtle-surface)', color: 'var(--secondary-text)' }}
                  />
                </div>
              )}

              <div style={{
                padding: '0.75rem',
                backgroundColor: 'var(--subtle-surface)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.75rem',
                color: 'var(--muted-text)',
                marginBottom: '1.5rem'
              }}>
                <strong>Notice:</strong> Modifying your display name updates local frontend references only. It does not alter municipal government citizen registries.
              </div>

              <button type="submit" className="btn btn-sm">
                Save Profile Changes
              </button>
            </form>
          </div>

          {/* Preferences & System Settings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Preferences */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Bell size={18} /> Notification Preferences
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: '0.875rem' }}>
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--primary-ink)' }}>In-App Status Alerts</div>
                    <small style={{ color: 'var(--muted-text)' }}>Simulate notifications on status progression</small>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                  />
                </label>

                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: '0.875rem' }}>
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--primary-ink)' }}>Auto-Refresh State</div>
                    <small style={{ color: 'var(--muted-text)' }}>Synchronize metrics across browser updates</small>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoRefresh}
                    onChange={(e) => setAutoRefresh(e.target.checked)}
                  />
                </label>
              </div>
            </div>

            {/* Storage Administration & Reset Demo Data */}
            <div className="card" style={{ borderLeft: '4px solid var(--status-rejected)' }}>
              <div className="card-header">
                <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-ink)' }}>
                  <RotateCcw size={18} color="var(--status-rejected)" /> Reset Demo Application Data
                </h3>
              </div>

              <p style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                Clears all custom grievances, administrative status changes, timeline events, and restored initial seed complaints and notifications.
              </p>

              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => setConfirmResetOpen(true)}
              >
                Reset Demo Data to Initial Seed
              </button>
            </div>
          </div>
        </div>

        {/* Confirmation Dialog for Reset */}
        <ConfirmDialog
          isOpen={confirmResetOpen}
          title="Reset All Demo Data?"
          message="This action will erase all modifications, newly reported issues, and timeline entries, restoring the original initial seed data. Are you sure you wish to proceed?"
          confirmText="Yes, Reset Everything"
          cancelText="Cancel"
          isDanger={true}
          onConfirm={handleResetDataConfirm}
          onCancel={() => setConfirmResetOpen(false)}
        />

        {/* Toast */}
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setToastMessage('')}
        />
      </div>
  );
};

export default Profile;
