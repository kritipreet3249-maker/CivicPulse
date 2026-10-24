import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Clock,
  Activity,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  MapPin,
  AlertCircle,
  Award,
  ThumbsUp,
  Map,
  Users,
  ShieldCheck,
  Megaphone,
  User,
  ShieldAlert
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import { formatRelativeTime } from '../../utils/dateUtils';
import { calculateSLARemaining, calculateCitizenMilestones } from '../../utils/complaintUtils';

const CitizenDashboard = () => {
  const { user } = useAuth();
  const { citizenComplaints, citizenStats, complaints } = useComplaints();

  const recentComplaints = citizenComplaints.slice(0, 5);

  // Compute citizen milestone badges
  const milestones = useMemo(() => {
    return calculateCitizenMilestones(citizenComplaints);
  }, [citizenComplaints]);

  const unlockedCount = milestones.filter(m => m.unlocked).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Welcome & Action Banner */}
      <div
        className="card"
        style={{
          padding: '1.75rem 2rem',
          backgroundColor: '#1E1E26',
          border: '1px solid #2E2E3A',
          borderRadius: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle decorative background accent */}
        <div style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '160px',
          height: '160px',
          borderRadius: '50%',
          backgroundColor: 'rgba(236, 161, 166, 0.05)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '600px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.72rem',
            fontWeight: 600,
            color: '#ECA1A6',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: '4px'
          }}>
            <ShieldCheck size={14} />
            <span>Civic Transparency Portal</span>
          </div>
          <h1 style={{
            fontSize: '1.65rem',
            fontWeight: 700,
            color: '#FFFFFF',
            margin: '0 0 6px 0',
            letterSpacing: '-0.02em'
          }}>
            Welcome back, <span style={{ color: '#ECA1A6' }}>{user?.name || 'Citizen'}</span>
          </h1>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#8E8E9A', lineHeight: 1.5 }}>
            Submit public infrastructure issues, monitor dispatch crews, endorse neighborhood grievances, and track verified resolution proofs.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link
            to="/report"
            className="btn btn-primary"
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <PlusCircle size={16} />
            <span>Report Grievance</span>
          </Link>
          <Link
            to="/complaints"
            className="btn btn-secondary"
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <FileText size={16} color="#ECA1A6" />
            <span>Track My Complaints</span>
          </Link>
        </div>
      </div>

      {/* 4 Primary Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Reported"
          count={citizenStats.total}
          icon={FileText}
          description="Grievances submitted by you"
        />
        <StatCard
          title="Under Review"
          count={citizenStats.pending}
          icon={Clock}
          description="Queued with municipal engineers"
          highlightColor="#D8B77A"
        />
        <StatCard
          title="Active Field Crews"
          count={citizenStats.inProgress}
          icon={Activity}
          description="Maintenance dispatched on site"
          highlightColor="#91A8C9"
        />
        <StatCard
          title="Resolved Proofs"
          count={citizenStats.resolved}
          icon={CheckCircle2}
          description={`${citizenStats.resolutionRate}% closure compliance`}
          highlightColor="#87B89A"
        />
      </div>

      {/* Feature G: Citizen Milestones & Engagement Section */}
      <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={18} color="#ECA1A6" />
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#FFFFFF' }}>
                Civic Engagement Milestones & Badges
              </h3>
            </div>
            <p style={{ margin: '3px 0 0 0', fontSize: '0.78rem', color: '#8E8E9A' }}>
              Earn civic verification badges as your reports are resolved and receive community endorsements.
            </p>
          </div>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            padding: '4px 10px',
            borderRadius: '999px',
            backgroundColor: 'rgba(236, 161, 166, 0.15)',
            color: '#ECA1A6',
            border: '1px solid rgba(236, 161, 166, 0.3)'
          }}>
            {unlockedCount} of {milestones.length} Badges Unlocked
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.85rem' }}>
          {milestones.map((m) => (
            <div
              key={m.id}
              style={{
                padding: '1rem',
                backgroundColor: m.unlocked ? '#1A1A22' : '#141419',
                borderRadius: '12px',
                border: '1px solid',
                borderColor: m.unlocked ? 'rgba(236, 161, 166, 0.4)' : '#262633',
                opacity: m.unlocked ? 1 : 0.65,
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: m.unlocked ? '#FFFFFF' : '#8E8E9A'
                }}>
                  {m.title}
                </span>
                {m.unlocked ? (
                  <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#87B89A' }}>Unlocked</span>
                ) : (
                  <span style={{ fontSize: '0.6875rem', color: '#656573' }}>{m.progress}/{m.max}</span>
                )}
              </div>
              <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.72rem', color: '#8E8E9A', lineHeight: 1.35 }}>
                {m.description}
              </p>
              {/* Progress bar */}
              <div style={{ height: '4px', backgroundColor: '#262633', borderRadius: '2px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${Math.round((m.progress / m.max) * 100)}%`,
                    backgroundColor: m.unlocked ? '#ECA1A6' : '#91A8C9'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Complaints Table */}
      <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#FFFFFF' }}>
              My Recent Grievances
            </h3>
            <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#8E8E9A' }}>
              Live status progression and estimated resolution turnaround times.
            </p>
          </div>
          <Link
            to="/complaints"
            className="btn btn-secondary btn-sm"
            style={{ textDecoration: 'none' }}
          >
            View All ({citizenComplaints.length})
          </Link>
        </div>

        {recentComplaints.length === 0 ? (
          <EmptyState
            title="No Complaints Submitted Yet"
            description="You have not reported any civic issues yet. Once you submit a grievance, track its progress and timeline here."
            actionLabel="Report Your First Issue"
            actionTo="/report"
          />
        ) : (
          <div className="table-responsive">
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2E2E3A', textAlign: 'left', color: '#8E8E9A', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '0.65rem 0.75rem' }}>ID</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Issue Title</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Category</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Sector</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Status</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>SLA Target</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Endorsements</th>
                  <th style={{ padding: '0.65rem 0.75rem', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentComplaints.map((c) => {
                  const sla = calculateSLARemaining(c.dueDate, c.status);
                  const votes = Array.isArray(c.upvotes) ? c.upvotes.length : 0;
                  return (
                    <tr key={c.id} style={{ borderBottom: '1px solid #262633', fontSize: '0.85rem' }}>
                      <td style={{ padding: '0.75rem' }}>
                        <span className="id-chip">{c.id}</span>
                      </td>
                      <td style={{ padding: '0.75rem', fontWeight: 500, color: '#FFFFFF' }}>
                        <div style={{ maxWidth: '240px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {c.title}
                        </div>
                      </td>
                      <td style={{ padding: '0.75rem', color: '#C8C8D4' }}>{c.category}</td>
                      <td style={{ padding: '0.75rem', color: '#8E8E9A' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <MapPin size={12} color="#ECA1A6" />
                          <span>{c.location?.area?.split(' - ')[0] || 'Metro City'}</span>
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <StatusBadge status={c.status} />
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <span style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: sla.isOverdue ? '#ECA1A6' : '#C8C8D4'
                        }}>
                          {sla.label}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#ECA1A6', fontSize: '0.78rem', fontWeight: 600 }}>
                          <ThumbsUp size={12} /> {votes}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                        <Link
                          to={`/complaints/${c.id}`}
                          className="btn btn-secondary btn-sm"
                          style={{ textDecoration: 'none' }}
                        >
                          Audit Log
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Section 18: Informational Panels (Announcements, Profile, Portal Health) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {/* Panel 1: Municipal Announcements */}
        <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <Megaphone size={18} color="#ECA1A6" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>
              Municipal Advisories & Notices
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#141419', borderRadius: '10px', border: '1px solid #262633' }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>
                Monsoon Drainage Desilting (Sector 4–12)
              </div>
              <div style={{ fontSize: '0.75rem', color: '#8E8E9A', marginTop: '2px' }}>
                Public Works crews active through Thursday. Expect minor traffic diversions on Main Arterial.
              </div>
            </div>
            <div style={{ padding: '0.75rem', backgroundColor: '#141419', borderRadius: '10px', border: '1px solid #262633' }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>
                Night Water Pipeline Augmentation
              </div>
              <div style={{ fontSize: '0.75rem', color: '#8E8E9A', marginTop: '2px' }}>
                Low pressure between 11:00 PM and 4:00 AM due to scheduled valve replacements.
              </div>
            </div>
          </div>
        </div>

        {/* Panel 2: City Portal Health & Transparency Status */}
        <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <ShieldCheck size={18} color="#87B89A" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>
              City Portal Health & Runtime
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#8E8E9A', lineHeight: 1.5, margin: '0 0 1rem 0' }}>
            This application is running entirely in your browser using persistent client-side storage. Grievance workflows, timelines, and status transitions operate offline with zero remote telemetry.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', backgroundColor: '#141419', borderRadius: '8px', border: '1px solid #262633' }}>
            <span style={{ fontSize: '0.78rem', color: '#C8C8D4' }}>Browser LocalStorage Sync</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#87B89A', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#87B89A' }} /> Active & Healthy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
