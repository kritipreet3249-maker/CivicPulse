import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Clock,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Building,
  Layers,
  ArrowRight,
  TrendingUp,
  Download,
  Shuffle,
  ShieldAlert,
  Check,
  MapPin
} from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import { useComplaints } from '../../context/ComplaintContext';
import { DEPARTMENTS, ISSUE_CATEGORIES } from '../../constants/appConstants';
import { calculateSLARemaining, exportComplaintsToCSV } from '../../utils/complaintUtils';

const AdminDashboard = () => {
  const { complaints, overallStats, reassignDepartment } = useComplaints();

  // Urgent triage items (Unreviewed or Overdue or Urgent priority)
  const urgentComplaints = useMemo(() => {
    return complaints.filter((c) => {
      const sla = calculateSLARemaining(c.dueDate, c.status);
      return sla.isOverdue || c.priority === 'Urgent' || c.status === 'Submitted';
    });
  }, [complaints]);

  // Feature O: Department Workload Balancing Evaluation
  const workloadInsights = useMemo(() => {
    const deptLoads = DEPARTMENTS.map((dept) => {
      const active = complaints.filter(c => c.department === dept && c.status !== 'Resolved' && c.status !== 'Rejected');
      const overdue = active.filter(c => calculateSLARemaining(c.dueDate, c.status).isOverdue);
      return {
        dept,
        activeCount: active.length,
        overdueCount: overdue.length,
        overdueItems: overdue
      };
    });

    // Find heavily loaded departments (highest active count or > 0 overdue)
    const overloaded = deptLoads.filter(d => d.overdueCount > 0 || d.activeCount >= 3);
    const underloaded = deptLoads.filter(d => d.activeCount <= 1);

    const suggestions = [];
    overloaded.forEach(ov => {
      ov.overdueItems.forEach(item => {
        // Find best alternate department if applicable
        const alternate = underloaded.find(u => u.dept !== ov.dept) || deptLoads.find(d => d.dept !== ov.dept);
        if (alternate) {
          suggestions.push({
            complaintId: item.id,
            complaintTitle: item.title,
            fromDept: ov.dept,
            toDept: alternate.dept,
            reason: `${ov.dept} has ${ov.activeCount} active tasks (${ov.overdueCount} overdue). Reassign to ${alternate.dept} for SLA rescue.`
          });
        }
      });
    });

    return {
      deptLoads,
      suggestions: suggestions.slice(0, 2)
    };
  }, [complaints]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Header Banner */}
      <div style={{
        padding: '1.75rem 2rem',
        backgroundColor: '#1E1E26',
        borderRadius: '16px',
        border: '1px solid #2E2E3A',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div>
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
            <Building size={14} />
            <span>Central Municipal Command</span>
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF', margin: '0 0 6px 0', letterSpacing: '-0.02em' }}>
            Municipal Governance & Dispatch Triage
          </h1>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#8E8E9A' }}>
            Cross-departmental resource orchestration, live SLA breach alerts, and intelligent workload rebalancing.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => exportComplaintsToCSV(complaints)}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>
          <Link
            to="/admin/complaints"
            className="btn btn-secondary"
            style={{ textDecoration: 'none' }}
          >
            Manage Complaints ({complaints.length})
          </Link>
        </div>
      </div>

      {/* Critical SLA Overdue Alert if overdue > 0 */}
      {overallStats.overdue > 0 && (
        <div style={{
          padding: '1rem 1.25rem',
          borderRadius: '12px',
          backgroundColor: 'rgba(236, 161, 166, 0.08)',
          border: '1px solid rgba(236, 161, 166, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor: 'rgba(236, 161, 166, 0.2)',
              color: '#ECA1A6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <ShieldAlert size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#ECA1A6' }}>
                SLA Breach Warning: {overallStats.overdue} Grievance(s) Exceeded Turnaround Window
              </div>
              <div style={{ fontSize: '0.75rem', color: '#8E8E9A' }}>
                Immediate field supervisor intervention or inter-departmental load transfer required.
              </div>
            </div>
          </div>
          <Link
            to="/admin/complaints"
            className="btn btn-sm"
            style={{ backgroundColor: '#ECA1A6', color: '#101015', border: 'none', fontWeight: 600 }}
          >
            Triage Overdue Items
          </Link>
        </div>
      )}

      {/* 5 Summary Stat Cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <StatCard
          title="Total Grievances"
          count={overallStats.total}
          icon={FileText}
          description="Total citizen submissions"
        />
        <StatCard
          title="Awaiting Triage"
          count={overallStats.submitted}
          icon={Clock}
          description="In review pipeline"
          highlightColor="#D8B77A"
        />
        <StatCard
          title="Active Field Crews"
          count={overallStats.inProgress}
          icon={Activity}
          description="Dispatched maintenance"
          highlightColor="#91A8C9"
        />
        <StatCard
          title="Resolved"
          count={overallStats.resolved}
          icon={CheckCircle2}
          description={`${overallStats.resolutionRate}% closure compliance`}
          highlightColor="#87B89A"
        />
        <StatCard
          title="Overdue SLAs"
          count={overallStats.overdue}
          icon={AlertTriangle}
          description="Exceeded standard SLA"
          highlightColor="#ECA1A6"
        />
      </div>

      {/* Feature O: Workload Balancing Recommendations Card */}
      {workloadInsights.suggestions.length > 0 && (
        <div className="card" style={{ padding: '1.25rem 1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <Shuffle size={17} color="#ECA1A6" />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>
              Intelligent Workload Balancing Recommendations
            </h3>
            <span style={{ fontSize: '0.7rem', color: '#8E8E9A', marginLeft: 'auto' }}>
              Automated resource load optimizer
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {workloadInsights.suggestions.map((sug) => (
              <div
                key={sug.complaintId}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '10px',
                  backgroundColor: '#16161D',
                  border: '1px solid #2A2A36',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                    <span className="id-chip">{sug.complaintId}</span>
                    <strong style={{ fontSize: '0.85rem', color: '#FFFFFF' }}>{sug.complaintTitle}</strong>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#8E8E9A' }}>
                    Transfer from <span style={{ color: '#ECA1A6' }}>{sug.fromDept}</span> &rarr; <span style={{ color: '#87B89A' }}>{sug.toDept}</span> • {sug.reason}
                  </div>
                </div>

                <button
                  onClick={() => reassignDepartment(sug.complaintId, sug.toDept, sug.reason)}
                  className="btn btn-secondary btn-sm"
                  style={{ gap: '4px', borderColor: '#ECA1A6', color: '#ECA1A6' }}
                >
                  <Check size={14} />
                  <span>Transfer to {sug.toDept}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SVG Intake & Resolution Trends + Department Workload Split */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* SVG Intake Trend Visualizer */}
        <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>
                7-Day Intake vs Resolution Trend
              </h3>
              <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#8E8E9A' }}>
                Municipal turnaround velocity
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', fontSize: '0.72rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#ECA1A6' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#ECA1A6' }} /> Intake
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#87B89A' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#87B89A' }} /> Resolved
              </span>
            </div>
          </div>

          <div style={{ width: '100%', height: '170px' }}>
            <svg viewBox="0 0 400 160" style={{ width: '100%', height: '100%', display: 'block' }}>
              {/* Grid Lines */}
              <line x1="20" y1="30" x2="380" y2="30" stroke="#252533" strokeDasharray="3,3" />
              <line x1="20" y1="70" x2="380" y2="70" stroke="#252533" strokeDasharray="3,3" />
              <line x1="20" y1="110" x2="380" y2="110" stroke="#252533" strokeDasharray="3,3" />
              <line x1="20" y1="140" x2="380" y2="140" stroke="#2E2E3D" />

              {/* Intake Line (Dusty Rose) */}
              <path
                d="M 30,120 Q 80,70 140,85 T 250,50 T 360,40"
                fill="none"
                stroke="#ECA1A6"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Resolved Line (Sage Green) */}
              <path
                d="M 30,135 Q 80,110 140,95 T 250,75 T 360,55"
                fill="none"
                stroke="#87B89A"
                strokeWidth="2"
                strokeDasharray="4,3"
                strokeLinecap="round"
              />

              {/* Day markers */}
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dIdx) => (
                <text
                  key={day}
                  x={30 + dIdx * 55}
                  y="155"
                  fill="#656573"
                  fontSize="9"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {day}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Department Workload Distribution */}
        <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>
              Department Capacity Load
            </h3>
            <span style={{ fontSize: '0.72rem', color: '#8E8E9A' }}>{DEPARTMENTS.length} Units</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {DEPARTMENTS.map((dept) => {
              const count = overallStats.byDepartment[dept] || 0;
              const pct = overallStats.total > 0 ? Math.round((count / overallStats.total) * 100) : 0;
              return (
                <div key={dept}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '3px' }}>
                    <span style={{ color: '#E4E4EB', fontWeight: 500 }}>{dept}</span>
                    <span style={{ color: '#8E8E9A' }}>{count} issues ({pct}%)</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: '#16161D', borderRadius: '3px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        backgroundColor: dept === 'Public Works' ? '#ECA1A6' : dept === 'Sanitation' ? '#87B89A' : '#91A8C9'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Immediate Triage Complaints Table */}
      <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#FFFFFF' }}>
              Complaints Requiring Attention & Triage
            </h3>
            <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#8E8E9A' }}>
              Grievances flagged urgent, approaching SLA limits, or in unassigned queue.
            </p>
          </div>
          <Link
            to="/admin/complaints"
            className="btn btn-secondary btn-sm"
            style={{ textDecoration: 'none' }}
          >
            All Complaints ({complaints.length})
          </Link>
        </div>

        {urgentComplaints.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#8E8E9A', fontSize: '0.85rem' }}>
            No complaints currently pending triage or review.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2E2E3A', textAlign: 'left', color: '#8E8E9A', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '0.65rem 0.75rem' }}>ID</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Citizen</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Issue Title</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Department</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Priority</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>Status</th>
                  <th style={{ padding: '0.65rem 0.75rem' }}>SLA Urgency</th>
                  <th style={{ padding: '0.65rem 0.75rem', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {urgentComplaints.slice(0, 6).map((c) => {
                  const sla = calculateSLARemaining(c.dueDate, c.status);
                  return (
                    <tr key={c.id} style={{ borderBottom: '1px solid #262633', fontSize: '0.85rem' }}>
                      <td style={{ padding: '0.75rem' }}>
                        <span className="id-chip">{c.id}</span>
                      </td>
                      <td style={{ padding: '0.75rem', color: '#C8C8D4' }}>{c.citizenName}</td>
                      <td style={{ padding: '0.75rem', fontWeight: 500, color: '#FFFFFF' }}>
                        <div style={{ maxWidth: '220px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {c.title}
                        </div>
                      </td>
                      <td style={{ padding: '0.75rem', color: '#8E8E9A' }}>{c.department || 'Unassigned'}</td>
                      <td style={{ padding: '0.75rem' }}>
                        <PriorityBadge priority={c.priority} />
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
                      <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                        <Link
                          to={`/admin/complaints/${c.id}`}
                          className="btn btn-secondary btn-sm"
                          style={{ textDecoration: 'none' }}
                        >
                          Triage & Assign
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
    </div>
  );
};

export default AdminDashboard;
