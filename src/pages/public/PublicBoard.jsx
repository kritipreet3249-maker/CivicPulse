import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ThumbsUp,
  Search,
  Filter,
  MapPin,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  Building2,
  Calendar
} from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';
import { useAuth } from '../../context/AuthContext';
import { CITY_AREAS, CATEGORIES } from '../../constants/appConstants';
import { maskCitizenName, maskCitizenContact, calculateSLARemaining } from '../../utils/complaintUtils';
import { formatDate } from '../../utils/dateUtils';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';

const PublicBoard = () => {
  const { complaints, toggleUpvoteComplaint } = useComplaints();
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('upvotes'); // 'upvotes' | 'newest' | 'oldest'

  // Filter and sort complaints
  const displayedComplaints = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    const filtered = complaints.filter((c) => {
      const matchQuery =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        (c.location?.area && c.location.area.toLowerCase().includes(q));

      const matchCategory = selectedCategory === 'All' || c.category === selectedCategory;
      const matchArea = selectedArea === 'All' || (c.location?.area && c.location.area === selectedArea);
      const matchStatus = selectedStatus === 'All' || c.status === selectedStatus;

      return matchQuery && matchCategory && matchArea && matchStatus;
    });

    return filtered.sort((a, b) => {
      const aVotes = Array.isArray(a.upvotes) ? a.upvotes.length : 0;
      const bVotes = Array.isArray(b.upvotes) ? b.upvotes.length : 0;

      if (sortBy === 'upvotes') {
        if (bVotes !== aVotes) return bVotes - aVotes;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      // 'newest'
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [complaints, searchTerm, selectedCategory, selectedArea, selectedStatus, sortBy]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header Banner */}
      <div style={{
        padding: '1.5rem 1.75rem',
        backgroundColor: '#1A1A22',
        borderRadius: '16px',
        border: '1px solid #2B2B38',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ maxWidth: '640px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '2px 8px',
            borderRadius: '999px',
            backgroundColor: 'rgba(236, 161, 166, 0.12)',
            color: '#ECA1A6',
            fontSize: '0.72rem',
            fontWeight: 600,
            marginBottom: '6px'
          }}>
            <ShieldCheck size={13} />
            <span>Community Transparency & Privacy Shield Active</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FFFFFF', margin: 0, letterSpacing: '-0.02em' }}>
            Public Civic Grievance Board
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#8E8E9A', lineHeight: 1.5 }}>
            Transparently track neighborhood issues, endorse urgent grievances with community upvotes, and monitor municipal resolution integrity. Citizen contact details are privacy-protected.
          </p>
        </div>

        <Link
          to="/report"
          className="btn btn-primary"
          style={{ textDecoration: 'none' }}
        >
          Submit New Grievance
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: '1rem 1.25rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
          {/* Search box */}
          <div style={{ position: 'relative' }}>
            <Search size={16} color="#8E8E9A" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search title, description, sector..."
              style={{
                width: '100%',
                padding: '0.5rem 0.75rem 0.5rem 2.25rem',
                backgroundColor: '#16161D',
                border: '1px solid #2A2A36',
                borderRadius: '8px',
                color: '#E4E4EB',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Sector Filter */}
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Sectors</option>
            {CITY_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#ECA1A6',
              fontWeight: 600,
              fontSize: '0.85rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="upvotes">🔥 Most Endorsed</option>
            <option value="newest">🕒 Newest First</option>
            <option value="oldest">📅 Oldest First</option>
          </select>
        </div>
      </div>

      {/* Grievances Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {displayedComplaints.length === 0 ? (
          <div className="card" style={{ padding: '3rem 1.5rem', textAlign: 'center', backgroundColor: '#1E1E26', borderRadius: '16px' }}>
            <p style={{ fontSize: '1rem', color: '#8E8E9A', margin: 0 }}>
              No complaints match your current search and filter criteria.
            </p>
          </div>
        ) : (
          displayedComplaints.map((complaint) => {
            const upvotesList = Array.isArray(complaint.upvotes) ? complaint.upvotes : [];
            const isUpvotedByMe = user ? upvotesList.includes(user.id) : false;
            const sla = calculateSLARemaining(complaint.dueDate, complaint.status);

            return (
              <div
                key={complaint.id}
                className="card"
                style={{
                  padding: '1.25rem 1.5rem',
                  backgroundColor: '#1E1E26',
                  border: '1px solid #2E2E3A',
                  borderRadius: '16px',
                  display: 'flex',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                  transition: 'border-color 0.15s ease'
                }}
              >
                {/* Upvote Pill Action */}
                <button
                  onClick={() => toggleUpvoteComplaint(complaint.id)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '54px',
                    padding: '8px 4px',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: isUpvotedByMe ? '#ECA1A6' : '#2F2F3D',
                    backgroundColor: isUpvotedByMe ? 'rgba(236, 161, 166, 0.15)' : '#16161D',
                    color: isUpvotedByMe ? '#ECA1A6' : '#8E8E9A',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  title={isUpvotedByMe ? 'Remove endorsement' : 'Endorse this civic issue'}
                >
                  <ThumbsUp size={18} strokeWidth={isUpvotedByMe ? 2.5 : 2} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, marginTop: '4px' }}>
                    {upvotesList.length}
                  </span>
                </button>

                {/* Complaint Body */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <span className="id-chip">{complaint.id}</span>
                      <StatusBadge status={complaint.status} />
                      <PriorityBadge priority={complaint.priority} />
                      <span style={{
                        fontSize: '0.72rem',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        backgroundColor: '#16161D',
                        color: '#91A8C9',
                        border: '1px solid #2A2A36'
                      }}>
                        {complaint.category}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: '#8E8E9A', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={13} />
                      <span>Reported {formatDate(complaint.createdAt)}</span>
                    </div>
                  </div>

                  <Link
                    to={`/complaints/${complaint.id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <h3 style={{
                      margin: '0 0 6px 0',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      lineHeight: 1.3
                    }}>
                      {complaint.title}
                    </h3>
                  </Link>

                  <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.85rem', color: '#8E8E9A', lineHeight: 1.5 }}>
                    {complaint.description}
                  </p>

                  {/* Resolution note banner if resolved */}
                  {complaint.status === 'Resolved' && complaint.resolutionNote && (
                    <div style={{
                      padding: '0.65rem 0.85rem',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(135, 184, 154, 0.08)',
                      border: '1px solid rgba(135, 184, 154, 0.25)',
                      color: '#87B89A',
                      fontSize: '0.78rem',
                      marginBottom: '0.75rem'
                    }}>
                      <strong>Resolution Note: </strong>
                      <span>{complaint.resolutionNote}</span>
                    </div>
                  )}

                  {/* Metadata Footer: Masked citizen info & locality */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    fontSize: '0.75rem',
                    color: '#8E8E9A',
                    paddingTop: '0.6rem',
                    borderTop: '1px solid #262633'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={13} color="#ECA1A6" />
                        <strong style={{ color: '#E4E4EB' }}>{complaint.location?.area || 'Metro City'}</strong>
                      </span>
                      <span>
                        Dept: <span style={{ color: '#C8C8D4' }}>{complaint.department || 'Unassigned'}</span>
                      </span>
                      <span>
                        Citizen: <span style={{ color: '#C8C8D4' }}>{maskCitizenName(complaint.citizenName)}</span>
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{
                        color: sla.isOverdue ? '#ECA1A6' : '#C8C8D4',
                        fontWeight: sla.isOverdue ? 700 : 500
                      }}>
                        {sla.label}
                      </span>
                      <Link
                        to={`/complaints/${complaint.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '2px',
                          color: '#ECA1A6',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          textDecoration: 'none'
                        }}
                      >
                        <span>Details</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PublicBoard;
