import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Clock,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Search,
  Zap,
  Droplets,
  Construction,
  Trash2,
  Activity,
  MapPin,
  Building2,
  ArrowUpRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useComplaints } from '../../context/ComplaintContext';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import { STATUSES } from '../../constants/complaintStatuses';
import { useLanguage } from '../../context/LanguageContext';

const LandingPage = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { overallStats, complaints } = useComplaints();
  const { t } = useLanguage();
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);

  const handleReportClick = (event) => {
    if (!user) {
      event.preventDefault();
      setShowAuthPrompt(true);
    }
  };

  useEffect(() => {
    if (!location.hash) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [location.hash]);

  const previewComplaint = complaints[0] || {
    id: 'CMP-2026-0001',
    title: 'Large Pothole on Sector 12 Arterial Road',
    category: 'Road Damage',
    department: 'Public Works',
    priority: 'High',
    status: STATUSES.IN_PROGRESS,
    location: { address: 'Crossway 4, near Civic Center Gate 2', area: 'Sector 12' },
    createdAt: '2026-10-09T08:30:00.000Z',
    dueDate: '2026-10-16T18:00:00.000Z'
  };

  const categories = [
    {
      title: "Road Damage & Potholes",
      icon: Construction,
      department: "Public Works",
      desc: "Crater holes, road subsidence, surface erosion, and asphalt disintegration.",
      count: complaints.filter(c => c.category === 'Road Damage').length,
      color: "#F59E0B"
    },
    {
      title: "Garbage & Sanitation",
      icon: Trash2,
      department: "Sanitation",
      desc: "Overflowing community bins, illegal dumpsites, and street sweeping requirements.",
      count: complaints.filter(c => c.category === 'Garbage & Sanitation').length,
      color: "#10B981"
    },
    {
      title: "Streetlight Failures",
      icon: Zap,
      department: "Electrical Department",
      desc: "Out-of-order lamp arrays, damaged poles, exposed wires, and dark public corridors.",
      count: complaints.filter(c => c.category === 'Streetlight Failures').length,
      color: "#EAB308"
    },
    {
      title: "Water Leakage",
      icon: Droplets,
      department: "Water Supply",
      desc: "Burst supply mains, low pressure valves, continuous seepage, and pipeline breaks.",
      count: complaints.filter(c => c.category === 'Water Leakage').length,
      color: "#0284C7"
    },
    {
      title: "Sewage & Drainage",
      icon: AlertTriangle,
      department: "Drainage Department",
      desc: "Blocked culverts, overflowing manholes, stormwater flooding, and collapsed grills.",
      count: complaints.filter(c => c.category === 'Sewage & Drainage').length,
      color: "#7C3AED"
    },
    {
      title: "Public Infrastructure",
      icon: Activity,
      department: "Public Works",
      desc: "Damaged bus stops, broken park fencing, damaged signage, and sidewalk hazards.",
      count: complaints.filter(c => c.category === 'Public Infrastructure').length,
      color: "#2563EB"
    }
  ];

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* 1. Hero Bento Section */}
      <section style={{
        padding: '5rem 1rem 4.5rem 1rem',
        borderBottom: '1px solid var(--borders)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container-main">
          {/* Live System Ticker Pill */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '0.4rem 1.1rem',
              backgroundColor: '#1E1E26',
              border: '1px solid #2E2E3A',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.78rem',
              fontWeight: 500,
              boxShadow: 'var(--shadow-sm)'
            }}>
              <span className="pulse-indicator-success" />
              <span style={{ fontWeight: 600, color: '#FFFFFF' }}>{t('Municipal Network Online')}</span>
              <span style={{ color: '#2E2E3A' }}>|</span>
              <span style={{ color: '#ECA1A6', fontWeight: 600 }}>{t('5 Core Public Divisions Active')}</span>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
            marginBottom: '4rem'
          }}>
            {/* Left Headline & CTAs */}
            <div>
              <h1 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.1,
                marginBottom: '1.5rem',
                color: 'var(--primary-ink)'
              }}>
                {t('Your City.')} <br />
                {t('Your Voice.')} <br />
                <span className="gradient-text">{t('Your Civic Pulse.')}</span>
              </h1>

              <p style={{
                fontSize: '1.05rem',
                color: 'var(--secondary-text)',
                lineHeight: 1.65,
                marginBottom: '2.25rem',
                maxWidth: '520px'
              }}>
                {t('A centralized, high-transparency municipal grievance platform connecting citizens directly with field operations. Track verified resolution audits with real-time updates.')}
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/report" onClick={handleReportClick} className="btn btn-lg">
                  {t('Report an Issue')} <ArrowRight size={18} />
                </Link>
                <Link to="/complaints" className="btn btn-secondary btn-lg">
                  <Search size={17} /> {t('Track a Complaint')}
                </Link>
              </div>

              {/* Verified Trust Badges */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                marginTop: '2.5rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--borders)',
                fontSize: '0.8125rem',
                color: 'var(--secondary-text)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={17} color="var(--status-resolved)" />
                  <span style={{ fontWeight: 500 }}>{t('Immutable Audit Trails')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Building2 size={17} color="var(--brand-primary)" />
                  <span style={{ fontWeight: 500 }}>{t('5 Civic Directorates')}</span>
                </div>
              </div>
            </div>

            {/* Right: Architectural Dossier Mock Card */}
            <div>
              <div className="card" style={{
                backgroundColor: '#1E1E26',
                borderRadius: '16px',
                padding: '1.85rem',
                boxShadow: 'var(--shadow-xl)',
                border: '1px solid #2E2E3A',
                borderTop: '4px solid #ECA1A6',
                position: 'relative'
              }}>
                {/* Mock Card Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--borders)',
                  marginBottom: '1.25rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="id-chip">{previewComplaint.id}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)', fontWeight: 500 }}>{t('Active Ticket')}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <StatusBadge status={previewComplaint.status} />
                    <PriorityBadge priority={previewComplaint.priority} />
                  </div>
                </div>

                {/* Ticket Title */}
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-ink)', fontWeight: 600 }}>
                  {previewComplaint.title}
                </h3>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.8125rem',
                  color: 'var(--muted-text)',
                  marginBottom: '1.5rem'
                }}>
                  <MapPin size={14} color="var(--brand-primary)" />
                  <span>{previewComplaint.location.address}</span>
                  <span>&bull;</span>
                  <span style={{ fontWeight: 600, color: 'var(--brand-primary)' }}>{t(previewComplaint.department)}</span>
                </div>

                {/* Simulated Stepper Indicator */}
                <div style={{
                  backgroundColor: 'var(--subtle-surface)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.1rem',
                  marginBottom: '1.5rem',
                  border: '1px solid var(--borders)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.65rem', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span style={{ color: 'var(--primary-ink)' }}>{t('Live Operations Dispatch')}</span>
                    <span style={{ color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span className="pulse-indicator" /> {t('Crew On-Site')}
                    </span>
                  </div>

                  <div className="metric-bar-track" style={{ height: '7px' }}>
                    <div className="metric-bar-fill" style={{ width: '65%' }} />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.55rem', fontSize: '0.7rem', color: 'var(--muted-text)', fontWeight: 500 }}>
                    <span>{t('Submitted')}</span>
                    <span>{t('Triage')}</span>
                    <span style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>{t('In Progress')}</span>
                    <span>{t('Resolved')}</span>
                  </div>
                </div>

                {/* Footer of Card */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  color: 'var(--muted-text)',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--borders)'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Clock size={13} color="var(--brand-primary)" /> {t('Target SLA: 5 Days Turnaround')}
                  </span>
                  <Link to={`/complaints/${previewComplaint.id}`} style={{ fontWeight: 600, color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    {t('Inspect Live Dossier')} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Sleek Bento Metric Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1.25rem'
          }}>
            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '3px solid var(--brand-primary)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--muted-text)', letterSpacing: '0.05em' }}>
                {t('Cumulative Inflow')}
              </span>
              <div style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--primary-ink)', letterSpacing: '-0.03em' }}>
                {overallStats.total}
              </div>
              <small style={{ color: 'var(--secondary-text)' }}>{t('Grievances recorded in local state')}</small>
            </div>

            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '3px solid var(--status-progress)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--muted-text)', letterSpacing: '0.05em' }}>
                {t('Active Operations')}
              </span>
              <div style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--status-progress)', letterSpacing: '-0.03em' }}>
                {overallStats.inProgress}
              </div>
              <small style={{ color: 'var(--secondary-text)' }}>{t('Crews currently deployed on-site')}</small>
            </div>

            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '3px solid var(--status-resolved)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--muted-text)', letterSpacing: '0.05em' }}>
                {t('Verified Resolutions')}
              </span>
              <div style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--status-resolved)', letterSpacing: '-0.03em' }}>
                {overallStats.resolved}
              </div>
              <small style={{ color: 'var(--secondary-text)' }}>{t('Documented municipal closures')}</small>
            </div>

            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', borderTop: '3px solid var(--brand-secondary)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--muted-text)', letterSpacing: '0.05em' }}>
                {t('Resolution Index')}
              </span>
              <div style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--brand-primary)', letterSpacing: '-0.03em' }}>
                {overallStats.resolutionRate}%
              </div>
              <small style={{ color: 'var(--secondary-text)' }}>{t('Turnaround efficiency benchmark')}</small>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Structured Workflow (3 Steps) */}
      <section id="how-it-works" style={{ padding: '5rem 1rem', borderBottom: '1px solid var(--borders)', backgroundColor: '#101015', scrollMarginTop: '80px' }}>
        <div className="container-main">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              color: 'var(--muted-text)',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: '0.5rem'
            }}>
              {t('Operational Workflow')}
            </span>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '0.5rem' }}>{t('How CivicPulse Resolves City Issues')}</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--secondary-text)' }}>
              {t('A 3-step lifecycle ensuring every grievance receives verifiable municipal attention.')}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', borderTop: '3px solid var(--brand-primary)' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--brand-gradient)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.95rem',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-mono)',
                boxShadow: 'var(--shadow-brand-btn)'
              }}>
                01
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-ink)' }}>{t('Report a Civic Issue')}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--secondary-text)', lineHeight: 1.6 }}>
                {t('Submit infrastructure or sanitation breakdowns with location, sector classification, severity tier, and photo evidence. Receive an instant traceable ID.')}
              </p>
            </div>

            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', borderTop: '3px solid var(--status-progress)' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.95rem',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-mono)',
                boxShadow: '0 4px 14px 0 rgba(124, 58, 237, 0.35)'
              }}>
                02
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-ink)' }}>{t('Track Progress Transparently')}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--secondary-text)', lineHeight: 1.6 }}>
                {t('Follow chronological audit notes as municipal officers verify reports, assign departmental crews, and deploy supervisors on-site.')}
              </p>
            </div>

            <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', borderTop: '3px solid var(--status-resolved)' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.95rem',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-mono)',
                boxShadow: '0 4px 14px 0 rgba(5, 150, 105, 0.35)'
              }}>
                03
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-ink)' }}>{t('Review Verified Resolution')}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--secondary-text)', lineHeight: 1.6 }}>
                {t('Inspect mandatory documented resolution notes upon completion. Simulated in-app notifications notify citizens the moment work concludes.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Issue Categories Grid */}
      <section id="categories" style={{ padding: '5rem 1rem', borderBottom: '1px solid var(--borders)', scrollMarginTop: '80px' }}>
        <div className="container-main">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              color: 'var(--brand-primary)',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: '0.5rem'
            }}>
              {t('Municipal Coverage')}
            </span>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '0.5rem' }}>{t('Problem Categories & Routing')}</h2>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: 'var(--secondary-text)' }}>
              {t('Standardized classification routes reports automatically to the appropriate municipal engineering branch.')}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem'
          }}>
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={i}
                  className="card card-hover"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    borderTop: `3px solid ${cat.color}`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: `${cat.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: cat.color,
                      border: `1px solid ${cat.color}35`
                    }}>
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      backgroundColor: `${cat.color}12`,
                      padding: '0.22rem 0.65rem',
                      borderRadius: 'var(--radius-full)',
                      color: cat.color,
                      border: `1px solid ${cat.color}30`
                    }}>
                      {t(cat.department)}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem', color: 'var(--primary-ink)' }}>{t(cat.title)}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--secondary-text)', flex: 1, lineHeight: 1.55 }}>
                    {t(cat.desc)}
                  </p>

                  <div style={{
                    marginTop: '1.25rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--borders)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.75rem',
                    color: 'var(--muted-text)'
                  }}>
                    <span><strong>{cat.count}</strong> {t('recorded cases')}</span>
                    <Link to="/report" onClick={handleReportClick} style={{ fontWeight: 600, color: cat.color, display: 'flex', alignItems: 'center', gap: '3px' }}>
                      {t('Report Issue')} <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Transparency & Accountability Modern Dark Banner */}
      <section style={{ padding: '5rem 1rem' }}>
        <div className="container-main">
          <div style={{
            background: 'linear-gradient(135deg, #0B132B 0%, #1E293B 100%)',
            color: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(2rem, 5vw, 4rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid #334155'
          }}>
            <div>
              <span style={{
                color: '#60A5FA',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                display: 'block',
                marginBottom: '0.75rem'
              }}>
                {t('Open Governance Standards')}
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: '2.3rem', marginBottom: '1rem', lineHeight: 1.2, letterSpacing: '-0.03em' }}>
                {t('Accountability Through Immutable Audit Logs')}
              </h2>
              <p style={{ color: '#94A3B8', fontSize: '0.975rem', lineHeight: 1.65, marginBottom: '2rem' }}>
                {t('Every status progression, departmental handover, and resolution documentation is immutably timestamped and recorded. Citizens and municipal directors share complete visibility without hidden queues.')}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/report" onClick={handleReportClick} className="btn btn-lg" style={{ backgroundColor: '#ECA1A6', color: '#101015', borderColor: '#ECA1A6', fontWeight: 600 }}>
                  {t('Submit First Grievance')}
                </Link>
                <Link to="/contact" className="btn btn-outline btn-lg" style={{ color: '#FFFFFF', borderColor: '#475569' }}>
                  {t('Read Policy FAQs')}
                </Link>
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(15, 23, 42, 0.75)',
              borderRadius: 'var(--radius-md)',
              padding: '1.75rem',
              border: '1px solid #334155',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.4)'
            }}>
              <h4 style={{ color: '#FFFFFF', marginBottom: '1.25rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                <Clock size={15} color="#60A5FA" /> {t('Sample Audit Trail')}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ borderLeft: '3px solid #10B981', paddingLeft: '1rem' }}>
                  <div style={{ fontSize: '0.8125rem', color: '#34D399', fontWeight: 600 }}>{t('Resolved & Closed')}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '3px' }}>
                    {t('Compactor deployed; area sanitized')} &bull; {t('Supervisor')} Rakesh Verma
                  </div>
                </div>
                <div style={{ borderLeft: '3px solid #7C3AED', paddingLeft: '1rem' }}>
                  <div style={{ fontSize: '0.8125rem', color: '#C084FC', fontWeight: 600 }}>{t('In Progress & Field Dispatch')}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '3px' }}>
                    {t('Asphalt patch crew dispatched under')} Eng. Ashish Bhatt
                  </div>
                </div>
                <div style={{ borderLeft: '3px solid #F59E0B', paddingLeft: '1rem' }}>
                  <div style={{ fontSize: '0.8125rem', color: '#FCD34D', fontWeight: 600 }}>{t('Under Review & Assigned')}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '3px' }}>
                    {t('Classified and routed to Public Works')} &bull; {t('Municipal Administrator')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {showAuthPrompt && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-auth-title"
          onClick={() => setShowAuthPrompt(false)}
        >
          <div className="modal-content animate-fade-up" onClick={(event) => event.stopPropagation()}>
            <h2 id="report-auth-title" style={{ marginTop: 0 }}>{t('Sign in or create an account')}</h2>
            <p style={{ color: 'var(--secondary-text)', marginBottom: '1.5rem' }}>
              {t('Please log in or sign up to report an issue.')}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAuthPrompt(false)}
              >
                {t('Cancel')}
              </button>
              <Link
                to="/login"
                state={{ from: { pathname: '/report' } }}
                className="btn btn-sm"
              >
                {t('Login')}
              </Link>
              <Link
                to="/register"
                state={{ from: { pathname: '/report' } }}
                className="btn btn-sm"
              >
                {t('Sign up')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
