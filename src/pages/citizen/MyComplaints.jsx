import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, PlusCircle, X, Download, Clock, ThumbsUp } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import { useComplaints } from '../../context/ComplaintContext';
import { ISSUE_CATEGORIES } from '../../constants/appConstants';
import { STATUS_LIST } from '../../constants/complaintStatuses';
import { filterAndSortComplaints, calculateSLARemaining, exportComplaintsToCSV } from '../../utils/complaintUtils';
import { formatDate, formatRelativeTime } from '../../utils/dateUtils';

const PAGE_SIZE = 6;

const MyComplaints = () => {
  const { citizenComplaints } = useComplaints();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter & sort citizen's complaints
  const filteredList = useMemo(() => {
    return filterAndSortComplaints(citizenComplaints, {
      searchTerm,
      statusFilter,
      categoryFilter,
      priorityFilter,
      sortBy
    });
  }, [citizenComplaints, searchTerm, statusFilter, categoryFilter, priorityFilter, sortBy]);

  // Pagination slice
  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredList.slice(start, start + PAGE_SIZE);
  }, [filteredList, currentPage]);

  const hasActiveFilters =
    searchTerm !== '' ||
    statusFilter !== 'All' ||
    categoryFilter !== 'All' ||
    priorityFilter !== 'All';

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setCategoryFilter('All');
    setPriorityFilter('All');
    setSortBy('newest');
    setCurrentPage(1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF', margin: '0 0 4px 0', letterSpacing: '-0.02em' }}>
            My Complaints Registry
          </h1>
          <p style={{ color: '#8E8E9A', fontSize: '0.85rem', margin: 0 }}>
            Track progress, active assignments, and verified resolution proofs for your reported grievances.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem' }}>
          <button
            onClick={() => exportComplaintsToCSV(citizenComplaints, 'my_complaints_archive.csv')}
            className="btn btn-secondary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
          <Link to="/report" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
            <PlusCircle size={15} />
            <span>Report New Issue</span>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: '1rem 1.25rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '14px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '0.75rem',
          alignItems: 'center'
        }}>
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              color="#8E8E9A"
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search by ID, keyword..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                width: '100%',
                padding: '0.5rem 0.75rem 0.5rem 2.2rem',
                backgroundColor: '#16161D',
                border: '1px solid #2A2A36',
                borderRadius: '8px',
                color: '#E4E4EB',
                fontSize: '0.82rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Statuses</option>
            {STATUS_LIST.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Categories</option>
            {ISSUE_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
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
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="lastUpdated">Sort: Updated</option>
          </select>
        </div>

        {hasActiveFilters && (
          <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#8E8E9A' }}>
            <span>Showing {filteredList.length} of {citizenComplaints.length} personal submissions</span>
            <button
              onClick={resetFilters}
              style={{ background: 'none', border: 'none', color: '#ECA1A6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}
            >
              <X size={12} /> Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Complaints Table */}
      <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
        {filteredList.length === 0 ? (
          <EmptyState
            title="No Matching Complaints Found"
            description="You don't have any reported grievances matching your current search criteria."
            actionLabel="Clear Filters"
            onAction={resetFilters}
          />
        ) : (
          <>
            <div className="table-responsive">
              <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2E2E3A', textAlign: 'left', color: '#8E8E9A', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Complaint ID</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Date Filed</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Title & Description</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Category & Dept</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Priority</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Status</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>SLA Target</th>
                    <th style={{ padding: '0.65rem 0.75rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedList.map((c) => {
                    const sla = calculateSLARemaining(c.dueDate, c.status);
                    const votes = Array.isArray(c.upvotes) ? c.upvotes.length : 0;
                    return (
                      <tr key={c.id} style={{ borderBottom: '1px solid #262633', fontSize: '0.85rem' }}>
                        <td style={{ padding: '0.75rem' }}>
                          <span className="id-chip">{c.id}</span>
                        </td>
                        <td style={{ padding: '0.75rem', color: '#8E8E9A' }}>
                          <small>{formatDate(c.createdAt)}</small>
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <div style={{ fontWeight: 600, color: '#FFFFFF', marginBottom: '2px' }}>
                            {c.title}
                          </div>
                          <small style={{ color: '#8E8E9A', display: 'block', maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {c.description}
                          </small>
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <div style={{ fontSize: '0.82rem', color: '#E4E4EB' }}>{c.category}</div>
                          <small style={{ color: '#8E8E9A' }}>{c.department || 'Unassigned'}</small>
                        </td>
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
                          <Link to={`/complaints/${c.id}`} className="btn btn-secondary btn-sm" style={{ textDecoration: 'none' }}>
                            Audit View
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalItems={filteredList.length}
              pageSize={PAGE_SIZE}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default MyComplaints;
