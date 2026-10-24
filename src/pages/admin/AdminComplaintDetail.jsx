import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Clock,
  AlertTriangle,
  Send,
  ShieldCheck,
  Camera
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import Toast from '../../components/common/Toast';
import { useComplaints } from '../../context/ComplaintContext';
import { useAuth } from '../../context/AuthContext';
import { DEPARTMENTS, DEPARTMENT_STAFF_MEMBERS } from '../../constants/appConstants';
import { STATUSES } from '../../constants/complaintStatuses';
import { calculateSLARemaining } from '../../utils/complaintUtils';
import { formatDate, formatDateTime, isOverdue } from '../../utils/dateUtils';

const AdminComplaintDetail = () => {
  const { id } = useParams();
  const { getComplaintById, updateComplaintStatus } = useComplaints();
  const { user } = useAuth();

  const complaint = getComplaintById(id);

  const [targetStatus, setTargetStatus] = useState(complaint?.status || '');
  const [targetDepartment, setTargetDepartment] = useState(complaint?.department || DEPARTMENTS[0]);
  const [targetStaff, setTargetStaff] = useState(complaint?.assignedTo || '');
  const [adminNote, setAdminNote] = useState('');
  const [resolutionNote, setResolutionNote] = useState(complaint?.resolutionNote || '');

  const [formError, setFormError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  if (!complaint) {
    return (
      <div className="card" style={{ padding: '3rem', textAlign: 'center', backgroundColor: '#1E1E26', borderRadius: '16px' }}>
        <h3 style={{ marginBottom: '0.5rem', color: '#FFFFFF' }}>Complaint Not Found</h3>
        <p style={{ color: '#8E8E9A', marginBottom: '1.5rem' }}>
          No municipal record found for ID <strong>{id}</strong>.
        </p>
        <Link to="/admin/complaints" className="btn btn-secondary btn-sm">
          <ArrowLeft size={14} /> Back to Complaints Management
        </Link>
      </div>
    );
  }

  const overdue = isOverdue(complaint.dueDate, complaint.status);
  const staffOptions = DEPARTMENT_STAFF_MEMBERS[targetDepartment] || [];

  const handleDepartmentChange = (newDept) => {
    setTargetDepartment(newDept);
    // Reset staff to first in department or unassigned
    setTargetStaff('');
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    setFormError('');

    const staffAssignmentChanged = targetStaff !== (complaint.assignedTo || '');
    const assignmentNote = staffAssignmentChanged
      ? targetStaff
        ? `Staff assigned to ${targetStaff}.`
        : 'Staff assignment cleared.'
      : '';
    const timelineNote = [adminNote.trim(), assignmentNote].filter(Boolean).join(' ');

    const res = updateComplaintStatus(complaint.id, targetStatus, {
      note: timelineNote,
      resolutionNote: resolutionNote,
      department: targetDepartment,
      staffName: targetStaff,
      actor: user?.name || 'Municipal Administrator'
    });

    if (res.success) {
      const assignmentConfirmation = staffAssignmentChanged
        ? targetStaff
          ? ` Staff assigned to ${targetStaff}.`
          : ' Staff assignment cleared.'
        : '';
      setToastMessage(`Complaint ${complaint.id} successfully updated to "${targetStatus}".${assignmentConfirmation}`);
      setToastType('success');
      setAdminNote('');
    } else {
      setFormError(res.error || 'Failed to update complaint.');
    }
  };

  const sla = calculateSLARemaining(complaint.dueDate, complaint.status);
  const upvotesCount = Array.isArray(complaint.upvotes) ? complaint.upvotes.length : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Navigation Breadcrumb */}
      <div>
        <Link
          to="/admin/complaints"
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
          <ArrowLeft size={14} /> Back to Complaints Management
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: '1.65rem', margin: 0, color: '#FFFFFF' }}>Grievance Inspection: {complaint.id}</h1>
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
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: '999px',
            backgroundColor: '#1E1E26',
            color: '#ECA1A6',
            border: '1px solid #2E2E3A'
          }}>
            {upvotesCount} Endorsements
          </span>
        </div>
      </div>

        {/* 2-Column Administrative Workspace */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start'
        }}>
          {/* Left Column: Complaint Details & Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Grievance Dossier</h3>
                <small>Citizen: <strong>{complaint.citizenName}</strong> ({complaint.citizenId})</small>
              </div>

              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-ink)' }}>
                {complaint.title}
              </h2>

              <p style={{
                fontSize: '0.875rem',
                color: 'var(--secondary-text)',
                backgroundColor: 'var(--subtle-surface)',
                padding: '1rem',
                borderRadius: 'var(--radius-sm)',
                lineHeight: 1.6,
                marginBottom: '1.25rem',
                whiteSpace: 'pre-wrap'
              }}>
                {complaint.description}
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '0.75rem',
                fontSize: '0.8125rem'
              }}>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Category</span>
                  <strong>{complaint.category}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Current Department</span>
                  <strong>{complaint.department}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Assigned Staff</span>
                  <strong>{complaint.assignedTo || 'Unassigned'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>SLA Target Due Date</span>
                  <strong style={{ color: overdue ? 'var(--status-rejected)' : 'inherit' }}>
                    {formatDate(complaint.dueDate)}
                  </strong>
                </div>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Filing Timestamp</span>
                  <span>{formatDateTime(complaint.createdAt)}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--muted-text)', display: 'block' }}>Last Action Timestamp</span>
                  <span>{formatDateTime(complaint.updatedAt)}</span>
                </div>
              </div>

              {/* Location details */}
              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--borders)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, fontSize: '0.8125rem', marginBottom: '0.25rem' }}>
                  <MapPin size={14} /> Reported Location
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)' }}>
                  {complaint.location.address}, {complaint.location.area}, {complaint.location.city}
                </div>
              </div>

              {/* Before & After Photo Evidence Inspection */}
              {(complaint.beforeImage || complaint.image || complaint.afterImage) && (
                <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #2E2E3A' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, fontSize: '0.85rem', color: '#FFFFFF' }}>
                      <Camera size={14} color="#ECA1A6" /> Photographic Verification Proofs
                    </div>
                    <span style={{ fontSize: '0.7rem', color: '#8E8E9A' }}>Inspection Records</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                    {(complaint.beforeImage || complaint.image) && (
                      <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #2E2E3A', backgroundColor: '#16161D' }}>
                        <div style={{ padding: '4px 8px', backgroundColor: '#1A1A24', fontSize: '0.7rem', fontWeight: 600, color: '#ECA1A6', borderBottom: '1px solid #282836' }}>
                          Reported Incident (Before)
                        </div>
                        <img
                          src={complaint.beforeImage || complaint.image}
                          alt="Reported Incident Condition"
                          style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                    )}

                    {complaint.afterImage && (
                      <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(135, 184, 154, 0.4)', backgroundColor: '#16161D' }}>
                        <div style={{ padding: '4px 8px', backgroundColor: 'rgba(135, 184, 154, 0.12)', fontSize: '0.7rem', fontWeight: 600, color: '#87B89A', borderBottom: '1px solid rgba(135, 184, 154, 0.25)' }}>
                          ✓ Field Resolution Proof (After)
                        </div>
                        <img
                          src={complaint.afterImage}
                          alt="Resolved Condition Proof"
                          style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Audit Timeline */}
            <div className="card">
              <div className="card-header">
                <h3 style={{ fontSize: '1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={16} /> Audit Timeline History
                </h3>
                <small>{complaint.timeline ? complaint.timeline.length : 0} logged actions</small>
              </div>

              <div className="timeline-list">
                {complaint.timeline && complaint.timeline.map((evt, idx) => (
                  <div key={evt.id || idx} className="timeline-node">
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <StatusBadge status={evt.status} size="normal" />
                        <small>{formatDateTime(evt.timestamp)}</small>
                      </div>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.8125rem', color: 'var(--primary-ink)' }}>
                        {evt.message}
                      </p>
                      <small style={{ color: 'var(--muted-text)' }}>
                        Action by: <strong>{evt.updatedBy}</strong>
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Administrative Triage & Status Update Form */}
          <div className="card" style={{ borderTop: '4px solid var(--primary-ink)' }}>
            <div className="card-header">
              <h3 style={{ fontSize: '1.1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={18} /> Official Action Form
              </h3>
              <span className="nav-role-badge">Administrator Action</span>
            </div>

            {formError && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem',
                backgroundColor: 'var(--status-rejected-bg)',
                color: 'var(--status-rejected)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8125rem',
                marginBottom: '1.25rem'
              }}>
                <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleUpdate}>
              {/* Controlled Status Progression */}
              <div className="form-group">
                <label className="form-label">Update Status *</label>
                <select
                  className="form-select"
                  value={targetStatus}
                  onChange={(e) => setTargetStatus(e.target.value)}
                >
                  <option value={STATUSES.SUBMITTED}>Submitted</option>
                  <option value={STATUSES.UNDER_REVIEW}>Under Review</option>
                  <option value={STATUSES.IN_PROGRESS}>In Progress</option>
                  <option value={STATUSES.RESOLVED}>Resolved</option>
                  <option value={STATUSES.REJECTED}>Rejected</option>
                </select>
                <span className="form-hint">
                  Allowed transitions follow the municipal state machine.
                </span>
              </div>

              {/* Department Reassignment */}
              <div className="form-group">
                <label className="form-label">Assigned Department</label>
                <select
                  className="form-select"
                  value={targetDepartment}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                >
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              {/* Staff Member Assignment */}
              <div className="form-group">
                <label className="form-label">Assign Field Officer / Crew Leader</label>
                <select
                  className="form-select"
                  value={targetStaff}
                  onChange={(e) => setTargetStaff(e.target.value)}
                >
                  <option value="">-- No specific staff assigned --</option>
                  {staffOptions.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Optional Administrative Timeline Note */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">
                  <span>Administrative Timeline Log Note (Optional)</span>
                </label>
                <textarea
                  rows={3}
                  className="form-textarea"
                  placeholder="Add specific operational notes for this status change..."
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <Link to="/admin/complaints" className="btn btn-secondary btn-sm">
                  Cancel
                </Link>
                <button type="submit" className="btn btn-sm">
                  <Send size={14} /> Commit Administrative Update
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Toast */}
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setToastMessage('')}
        />
      </div>
  );
};

export default AdminComplaintDetail;
