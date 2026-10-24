import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  MapPin,
  User,
  AlertTriangle,
  FileCheck,
  Edit3,
  XCircle,
  Camera,
  CheckCircle2,
  ThumbsUp
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Toast from '../../components/common/Toast';
import { useComplaints } from '../../context/ComplaintContext';
import { useAuth } from '../../context/AuthContext';
import { STATUSES } from '../../constants/complaintStatuses';
import { formatDateTime, formatDate, isOverdue } from '../../utils/dateUtils';
import { calculateSLARemaining } from '../../utils/complaintUtils';

const STAGES = [
  STATUSES.SUBMITTED,
  STATUSES.UNDER_REVIEW,
  STATUSES.IN_PROGRESS,
  STATUSES.RESOLVED
];

const ComplaintDetail = () => {
  const { id } = useParams();
  const { getComplaintById, withdrawComplaint, editComplaint, toggleUpvoteComplaint } = useComplaints();
  const { user } = useAuth();

  const complaint = getComplaintById(id);

  const [confirmWithdrawOpen, setConfirmWithdrawOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    address: ''
  });

  if (!complaint) {
    return (
      <div className="card" style={{ padding: '3rem', textAlign: 'center', backgroundColor: '#1E1E26', borderRadius: '16px' }}>
        <h3 style={{ marginBottom: '0.5rem', color: '#FFFFFF' }}>Complaint Not Found</h3>
        <p style={{ color: '#8E8E9A', marginBottom: '1.5rem' }}>
          The record for ID <strong>{id}</strong> could not be located in local demo storage.
        </p>
        <Link to="/complaints" className="btn btn-secondary btn-sm">
          <ArrowLeft size={14} /> Return to Complaints
        </Link>
      </div>
    );
  }

  // Citizens can only view complaints filed under their own account.
  if (user && user.role === 'citizen' && complaint.citizenId !== user.id) {
    return (
      <div className="card" style={{ padding: '3rem', textAlign: 'center', backgroundColor: '#1E1E26', borderRadius: '16px' }}>
        <AlertTriangle size={32} color="#ECA1A6" style={{ margin: '0 auto 1rem auto' }} />
        <h3 style={{ marginBottom: '0.5rem', color: '#FFFFFF' }}>Unauthorized Grievance Access</h3>
        <p style={{ color: '#8E8E9A', marginBottom: '1.5rem' }}>
          Citizens may only view grievance records filed under their own account profile.
        </p>
        <Link to="/complaints" className="btn btn-secondary btn-sm">
          <ArrowLeft size={14} /> Return to My Complaints
        </Link>
      </div>
    );
  }

  const isEligibleToModify = complaint.status === STATUSES.SUBMITTED;
  const overdue = isOverdue(complaint.dueDate, complaint.status);

  // Status stage index
  const getStageIndex = (st) => {
    if (st === STATUSES.REJECTED) return -1;
    return STAGES.indexOf(st);
  };
  const currentStageIndex = getStageIndex(complaint.status);

  const handleWithdrawConfirm = (reason) => {
    const res = withdrawComplaint(complaint.id, reason);
    setConfirmWithdrawOpen(false);
    if (res.success) {
      setToastMessage('Complaint has been successfully withdrawn.');
      setToastType('info');
    } else {
      setToastMessage(res.error || 'Failed to withdraw complaint.');
      setToastType('error');
    }
  };

  const handleOpenEdit = () => {
    setEditForm({
      title: complaint.title,
      description: complaint.description,
      address: complaint.location.address
    });
    setEditModalOpen(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const res = editComplaint(complaint.id, editForm);
    setEditModalOpen(false);
    if (res.success) {
      setToastMessage('Complaint details updated successfully.');
      setToastType('success');
    } else {
      setToastMessage(res.error || 'Failed to update details.');
      setToastType('error');
    }
  };

  const sla = calculateSLARemaining(complaint.dueDate, complaint.status);
  const upvotesList = Array.isArray(complaint.upvotes) ? complaint.upvotes : [];
  const isUpvotedByMe = user ? upvotesList.includes(user.id) : false;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Navigation Breadcrumb & Actions Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <Link
            to={user?.role === 'admin' ? '/admin/complaints' : '/complaints'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.8125rem',
              color: '#8E8E9A',
              marginBottom: '0.35rem',
              textDecoration: 'none'
            }}
          >
            <ArrowLeft size={14} /> Back to Complaints
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '1.65rem', margin: 0, color: '#FFFFFF' }}>Complaint {complaint.id}</h1>
            <StatusBadge status={complaint.status} size="large" />
            <PriorityBadge priority={complaint.priority} />
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: '999px',
              backgroundColor: sla.isOverdue ? 'rgba(236, 161, 166, 0.15)' : '#16161D',
              color: sla.isOverdue ? '#ECA1A6' : '#C8C8D4',
              border: `1px solid ${sla.isOverdue ? 'rgba(236, 161, 166, 0.35)' : '#2A2A36'}`
            }}>
              <Clock size={11} style={{ display: 'inline', marginRight: '4px' }} />
              {sla.label}
            </span>
          </div>
        </div>

        {/* Header Action Buttons (Upvote & Citizen Modify) */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            onClick={() => toggleUpvoteComplaint(complaint.id)}
            className="btn btn-secondary btn-sm"
            style={{
              borderColor: isUpvotedByMe ? '#ECA1A6' : '#2F2F3D',
              backgroundColor: isUpvotedByMe ? 'rgba(236, 161, 166, 0.15)' : '#16161D',
              color: isUpvotedByMe ? '#ECA1A6' : '#8E8E9A',
              gap: '5px'
            }}
          >
            <ThumbsUp size={14} strokeWidth={isUpvotedByMe ? 2.5 : 2} />
            <span>{upvotesList.length} Endorsement{upvotesList.length === 1 ? '' : 's'}</span>
          </button>

          {user?.role === 'citizen' && isEligibleToModify && (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleOpenEdit}
              >
                <Edit3 size={14} /> Edit Details
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => setConfirmWithdrawOpen(true)}
              >
                <XCircle size={14} /> Withdraw Complaint
              </button>
            </>
          )}
        </div>
      </div>

        {/* Status Stage Stepper (Visual Indicator) */}
        <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted-text)', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Lifecycle Progression
          </div>

          {complaint.status === STATUSES.REJECTED ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--status-rejected-bg)',
              color: 'var(--status-rejected)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem'
            }}>
              <XCircle size={18} />
              <span>
                This complaint was <strong>Closed / Rejected</strong>. Reason: {complaint.resolutionNote || 'Administrative rejection criteria.'}
              </span>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.5rem',
              position: 'relative'
            }}>
              {STAGES.map((stage, idx) => {
                const isCompleted = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                return (
                  <div
                    key={stage}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      position: 'relative'
                    }}
                  >
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: isCompleted ? 'var(--primary-ink)' : 'var(--subtle-surface)',
                      color: isCompleted ? '#FFFFFF' : 'var(--muted-text)',
                      border: `2px solid ${isCurrent ? 'var(--pure-black)' : isCompleted ? 'var(--primary-ink)' : 'var(--borders)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      marginBottom: '0.4rem',
                      zIndex: 2
                    }}>
                      {isCompleted ? <CheckCircle2 size={14} /> : idx + 1}
                    </div>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: isCurrent ? 700 : isCompleted ? 600 : 400,
                      color: isCompleted ? 'var(--primary-ink)' : 'var(--muted-text)'
                    }}>
                      {stage}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Two-Column Layout: Details on Left, Chronological Timeline on Right */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start'
        }}>
          {/* Left Column: Complaint Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--primary-ink)' }}>
                {complaint.title}
              </h2>

              <p style={{
                fontSize: '0.9rem',
                color: 'var(--secondary-text)',
                lineHeight: 1.6,
                backgroundColor: 'var(--subtle-surface)',
                padding: '1rem',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.5rem',
                whiteSpace: 'pre-wrap'
              }}>
                {complaint.description}
              </p>

              {/* Metadata Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                fontSize: '0.8125rem'
              }}>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Category</span>
                  <strong>{complaint.category}</strong>
                </div>

                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Assigned Department</span>
                  <strong>{complaint.department || 'Awaiting Triage'}</strong>
                </div>

                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Field Assignee</span>
                  <strong>{complaint.assignedTo || 'Unassigned'}</strong>
                </div>

                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Target Due Date</span>
                  <strong style={{ color: overdue ? 'var(--status-rejected)' : 'var(--primary-ink)' }}>
                    {formatDate(complaint.dueDate)}
                  </strong>
                </div>

                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Submission Date</span>
                  <span>{formatDateTime(complaint.createdAt)}</span>
                </div>

                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Last Recorded Action</span>
                  <span>{formatDateTime(complaint.updatedAt)}</span>
                </div>
              </div>

              {/* Location Card */}
              <div style={{
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--borders)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>
                  <MapPin size={16} color="var(--primary-ink)" /> Location Details
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--secondary-text)' }}>
                  <div>{complaint.location.address}</div>
                  <div style={{ color: 'var(--muted-text)', fontSize: '0.75rem', marginTop: '2px' }}>
                    {complaint.location.area}, {complaint.location.city}
                  </div>
                </div>
              </div>

              {/* Resolution Note if present */}
              {complaint.resolutionNote && (
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  backgroundColor: 'var(--status-resolved-bg)',
                  border: '1px solid var(--status-resolved-border)',
                  borderRadius: 'var(--radius-sm)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    color: 'var(--status-resolved)',
                    marginBottom: '0.35rem'
                  }}>
                    <FileCheck size={16} /> Official Resolution Note
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: '#065F46', lineHeight: 1.5 }}>
                    {complaint.resolutionNote}
                  </p>
                </div>
              )}

              {/* Before & After Photo Evidence Inspection */}
              {(complaint.beforeImage || complaint.image || complaint.afterImage) && (
                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #2E2E3A' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.9rem', color: '#FFFFFF' }}>
                      <Camera size={16} color="#ECA1A6" /> Verified Photographic Evidence
                    </div>
                    <span style={{ fontSize: '0.72rem', color: '#8E8E9A' }}>Inspection Documentation</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    {(complaint.beforeImage || complaint.image) && (
                      <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #2E2E3A', backgroundColor: '#16161D' }}>
                        <div style={{ padding: '6px 10px', backgroundColor: '#1A1A24', fontSize: '0.72rem', fontWeight: 600, color: '#ECA1A6', borderBottom: '1px solid #282836' }}>
                          Reported Incident Condition (Before)
                        </div>
                        <img
                          src={complaint.beforeImage || complaint.image}
                          alt="Reported Incident Condition"
                          style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                    )}

                    {complaint.afterImage && (
                      <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(135, 184, 154, 0.4)', backgroundColor: '#16161D' }}>
                        <div style={{ padding: '6px 10px', backgroundColor: 'rgba(135, 184, 154, 0.12)', fontSize: '0.72rem', fontWeight: 600, color: '#87B89A', borderBottom: '1px solid rgba(135, 184, 154, 0.25)' }}>
                          ✓ Verified Resolution Proof (After)
                        </div>
                        <img
                          src={complaint.afterImage}
                          alt="Resolved Condition Proof"
                          style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live Event Timeline */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={16} /> Audit Timeline Log
              </h3>
              <small>{complaint.timeline ? complaint.timeline.length : 0} recorded events</small>
            </div>

            <div className="timeline-list">
              {complaint.timeline && complaint.timeline.map((evt, idx) => {
                const isLast = idx === complaint.timeline.length - 1;
                return (
                  <div
                    key={evt.id || idx}
                    className={`timeline-node ${isLast ? 'current' : ''} ${evt.status === STATUSES.RESOLVED ? 'resolved' : ''} ${evt.status === STATUSES.REJECTED ? 'rejected' : ''}`}
                  >
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <StatusBadge status={evt.status} size="normal" />
                        <small>{formatDateTime(evt.timestamp)}</small>
                      </div>
                      <p style={{ margin: '0.35rem 0 0.25rem 0', fontSize: '0.8125rem', color: 'var(--primary-ink)', lineHeight: 1.45 }}>
                        {evt.message}
                      </p>
                      <div style={{ fontSize: '0.6875rem', color: 'var(--muted-text)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <User size={10} /> Recorded by: <strong>{evt.updatedBy || 'Municipal Official'}</strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Withdraw Confirmation Modal */}
        <ConfirmDialog
          isOpen={confirmWithdrawOpen}
          title="Withdraw Grievance"
          message="Are you sure you want to withdraw this complaint? Once withdrawn, this grievance will be marked as Closed and will not be forwarded to field inspection teams."
          confirmText="Yes, Withdraw Complaint"
          cancelText="Keep Complaint"
          isDanger={true}
          requiresInput={true}
          inputLabel="Reason for Withdrawal"
          inputPlaceholder="e.g., Issue resolved privately / logged by mistake..."
          onConfirm={handleWithdrawConfirm}
          onCancel={() => setConfirmWithdrawOpen(false)}
        />

        {/* Edit Complaint Details Modal */}
        {editModalOpen && (
          <div className="modal-overlay" role="dialog" aria-modal="true">
            <div className="modal-content">
              <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Edit Complaint Details</h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted-text)', marginBottom: '1.25rem' }}>
                You may update the title, description, or address while this complaint remains in 'Submitted' status.
              </p>

              <form onSubmit={handleSaveEdit}>
                <div className="form-group">
                  <label className="form-label">Title *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    required
                    rows={4}
                    className="form-textarea"
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">Street Address *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={editForm.address}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-sm">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Ephemeral Toast feedback */}
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setToastMessage('')}
        />
      </div>
  );
};

export default ComplaintDetail;
