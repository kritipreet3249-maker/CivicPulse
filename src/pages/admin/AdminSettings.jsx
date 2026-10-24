import React, { useState } from 'react';
import {
  RotateCcw,
  ShieldAlert,
  HardDrive
} from 'lucide-react';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Toast from '../../components/common/Toast';
import { useComplaints } from '../../context/ComplaintContext';
import { useNotifications } from '../../context/NotificationContext';

const AdminSettings = () => {
  const { complaints, resetAllData } = useComplaints();
  const { allNotifications } = useNotifications();

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  // Estimate local storage usage in bytes
  const getStorageUsageEstimate = () => {
    try {
      let totalBytes = 0;
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          totalBytes += (localStorage[key].length + key.length) * 2;
        }
      }
      return (totalBytes / 1024).toFixed(2);
    } catch {
      return '0';
    }
  };

  const handleResetConfirm = () => {
    resetAllData();
    setConfirmResetOpen(false);
    setToastMessage('All demo database keys reset to fresh municipal seed records.');
    setToastType('info');
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Municipal Platform Configuration</h1>
          <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem', margin: 0 }}>
            Inspect client-side storage boundaries, active mock services, and demo state controls.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {/* System Storage Diagnostics */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HardDrive size={18} /> Storage Architecture & Metrics
              </h3>
              <span className="nav-role-badge">Browser Local</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--borders)' }}>
                <span style={{ color: 'var(--secondary-text)' }}>Persistence Engine</span>
                <strong>Native Web localStorage</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--borders)' }}>
                <span style={{ color: 'var(--secondary-text)' }}>Active Complaint Records</span>
                <strong>{complaints.length} stored records</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--borders)' }}>
                <span style={{ color: 'var(--secondary-text)' }}>Logged Simulated Notifications</span>
                <strong>{allNotifications.length} items</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--borders)' }}>
                <span style={{ color: 'var(--secondary-text)' }}>Estimated Storage Utilization</span>
                <strong>~{getStorageUsageEstimate()} KB</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--secondary-text)' }}>Backend / Server Dependency</span>
                <strong style={{ color: 'var(--status-resolved)' }}>Zero (Fully Browser Sandboxed)</strong>
              </div>
            </div>
          </div>

          {/* Reset Demo Data & Seed Management */}
          <div className="card" style={{ borderLeft: '4px solid var(--status-rejected)' }}>
            <div className="card-header">
              <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <RotateCcw size={18} color="var(--status-rejected)" /> Seed State Administration
              </h3>
            </div>

            <p style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Resetting demo data clears all custom reported grievances, timeline logs, and status transitions, immediately re-seeding the platform with initial municipal demonstration cases.
            </p>

            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => setConfirmResetOpen(true)}
            >
              Reset All Demo Records
            </button>
          </div>
        </div>

        {/* Security & Architecture Limitation Card */}
        <div className="card" style={{ backgroundColor: 'var(--subtle-surface)', marginTop: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>
            <ShieldAlert size={18} color="var(--status-review)" /> Technical Specification & Security Notice
          </div>
          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--secondary-text)', lineHeight: 1.6 }}>
            As required by the project specification, CivicPulse has no remote server, Express backend, Node runtime, SQL/NoSQL database, or Firebase/Supabase connection. Client-side authentication and role-guarding exist solely as an interface simulation and must not be treated as cryptographically secure production authentication.
          </p>
        </div>

        {/* Reset Confirmation Dialog */}
        <ConfirmDialog
          isOpen={confirmResetOpen}
          title="Reset All Municipal Demo Data?"
          message="Are you sure you want to reset all complaint records, timeline entries, and notifications to default factory seed records? Any custom issues you submitted will be wiped."
          confirmText="Yes, Reset Seed Data"
          cancelText="Cancel"
          isDanger={true}
          onConfirm={handleResetConfirm}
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

export default AdminSettings;
